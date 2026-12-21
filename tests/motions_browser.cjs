// Local end-to-end checks. Studio writes to a new directory. All Jetson traffic is intercepted.
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { once } = require('node:events');
const { test } = require('node:test');
const { chromium } = require(require.resolve('playwright-core', { paths: [path.resolve(__dirname, '../ui')] }));

async function studio(t, { desktop = false } = {}) {
  const root = path.resolve(__dirname, '..');
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'island-browser-'));
  const port = Number(process.env.ISLAND_TEST_PORT || 8889);
  const url = 'http://127.0.0.1:' + port;
  const env = { ...process.env };
  delete env.ISLAND_DESKTOP;
  if (desktop) env.ISLAND_DESKTOP = '1';
  for (const name of ['RUNS', 'SETTINGS', 'POLICIES']) env['ISLA_' + name] = path.join(scratch, name);
  const server = spawn(
    process.env.PYTHON || (process.platform === 'win32' ? '.venv/Scripts/python.exe' : '.venv/bin/python'),
    ['-m', 'isla_rl.server', '--no-browser', '--stop-with-stdin', '--port', String(port)],
    { cwd: root, env, stdio: ['pipe', 'inherit', 'inherit'] },
  );
  t.after(async () => {
    if (server.exitCode === null) {
      const stopped = once(server, 'exit');
      server.stdin.end();
      await stopped;
    }
    fs.rmSync(scratch, { recursive: true, force: true });
  });
  for (let i = 0; i < 100; i++) {
    assert.equal(server.exitCode, null);
    if (
      await fetch(url + '/api/motions')
        .then((r) => r.ok)
        .catch(() => false)
    )
      break;
    await new Promise((r) => setTimeout(r, 200));
  }
  const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 1366, height: 800 }, colorScheme: 'dark' });
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('websocket', (socket) =>
    socket.on('framesent', (frame) => {
      if (/"type":"hw\./.test(String(frame.payload))) errors.push('hardware message');
      if (/"type":"sim\.(command|reset|play|jump)"/.test(String(frame.payload))) errors.push('live simulation message');
    }),
  );
  await page.route('**/api/hardware/**', (route) => {
    if (route.request().method() === 'GET') return route.continue();
    errors.push('Unexpected hardware request');
    return route.abort();
  });
  await page.route('**/api/motions/device', (r) => {
    errors.push('unexpected Jetson request');
    return r.abort();
  });
  return { page, url, errors };
}

test('Motion Library, saved simulation, history, archive and device disconnect', { timeout: 120000 }, async (t) => {
  const { page, url, errors } = await studio(t);
  let requests = 0;
  await page.route('**/api/motions/device', (route) => {
    const op = route.request().postDataJSON().op;
    if (op !== 'status') errors.push(op);
    return route.fulfill({
      json: {
        host: 'fixture-jetson',
        label: 'Fixture',
        interval: 30,
        request_ms: ++requests === 1 ? 5 : 4000,
        sample: { phase: 'test-phase', age_ms: 34, roll: 2, pitch: -4, rotation: 0.01, current: 1.1, voltage: null },
        kernel: 'test',
        runtime: 'test',
        python: '3',
        l4t: 'test',
        uptime_s: 60,
        inventory: [],
        battery: null,
        cpu: 20,
        gpu: 40,
        memory: [1, 4],
        storage: [3, 4],
        temperatures: { cpu: 54 },
        programs: [],
        events: [],
        records: [],
        journal: [],
        markers: [],
        controllers: [],
      },
    });
  });
  const click = (text) => page.getByText(text, { exact: true }).first().click();
  await page.goto(url + '/#motions');
  await page.locator('.motion-report').waitFor();
  assert.equal(await page.title(), 'Island Studio');
  for (const key of ['w', 'a', 'r', 'Space', 'j']) await page.keyboard.press(key);
  if (await page.getByText('Replay balance', { exact: true }).isEnabled()) {
    await click('Replay balance');
    await page.waitForFunction(() => document.querySelector('video')?.currentTime > 0);
    await page.getByText('Checks passed', { exact: true }).first().waitFor();
    const trace = page.locator('.balance-trace');
    assert.match(await trace.innerText(), /160 samples/i);
    await page.getByLabel('Recording phase').selectOption('1');
    assert.match(await trace.innerText(), /158 samples/i);
    await trace.locator('svg').first().press('ArrowLeft');
    assert.equal(await trace.locator('.curve-at').count(), 2);
    await click('Five forward steps');
    await click('Preview');
    await page.locator('.motion-track').waitFor();
    assert.equal(await page.locator('tbody tr:visible').count(), 5);
    const lastStep = page.getByRole('button', { name: 'Show landing 5' });
    const t = Number.parseFloat(await lastStep.innerText());
    await lastStep.click();
    await page
      .locator('.motion-view')
      .getByText('braking · ' + t.toFixed(3) + ' s')
      .waitFor();
    assert.ok((await page.locator('.motion-view').innerText()).includes('5 steps'));
    await page.locator('input[type=range]').fill('0');
    await page.locator('summary').filter({ hasText: 'Study ·' }).click();
    const held = page.locator('summary').filter({ hasText: 'no_support_data' });
    await held.click();
    await held.locator('..').getByRole('button', { name: 'Rehearse case' }).click();
    await page.locator('.motion-report > .block:not(details)').getByText('Scenario · no_support_data').waitFor();
    assert.equal(await page.locator('.motion-track input').getAttribute('max'), '0');
    const report = page.locator('.motion-report > .block:not(details)');
    assert.doesNotMatch(await report.innerText(), /Brake drift/);
    const interrupted = page.locator('summary').filter({ hasText: 'large_push' });
    await interrupted.click();
    await interrupted.locator('..').getByRole('button', { name: 'Rehearse case' }).click();
    await report.getByText('Scenario · large_push').waitFor();
    assert.match(await report.innerText(), /Interrupted at/);
    assert.doesNotMatch(await report.innerText(), /Brake drift/);
    await page.locator('summary').filter({ hasText: 'Randomized trials · 223/300' }).click();
    const filter = page.getByLabel('Filter trials');
    await filter.selectOption('regressed');
    assert.equal(await page.getByLabel('Trial seed').locator('option').count(), 16);
    assert.equal(await page.getByLabel('Trial seed').inputValue(), 'unseen_231047');
    await click('Rehearse trial');
    await report.getByText('Scenario · unseen_231047').waitFor();
    assert.match(await report.innerText(), /IMU \/ encoder \/ command/);
    assert.match(await report.innerText(), /forward/);
    await filter.selectOption('peak current');
    assert.equal(await page.getByLabel('Trial seed').locator('option').count(), 21);
  }
  await click('+ New');
  await page.fill('input[name=name]', 'preview-test');
  await page.fill('input[name=duration]', '1.4');
  await page.selectOption('form select', 'run/luma1-walk');
  assert.equal(await page.inputValue('input[name=duration]'), '1.4');
  await page.fill('input[name=Forward]', '0.2');
  await click('Save version');
  await page.locator('h2').filter({ hasText: 'preview-test' }).waitFor();
  await click('New version');
  assert.equal(await page.inputValue('input[name=version]'), '1.0.1');
  assert.equal(await page.inputValue('input[name=Forward]'), '0.2');
  await click('Save version');
  await page.getByText('Version 1.0.1', { exact: true }).waitFor();
  await click('Run program');
  await click('Run simulation');
  await page.locator('.motion-track').waitFor();
  await page.locator('summary').filter({ hasText: 'Supervised test records' }).click();
  await page.fill('input[name=operator]', 'browser fixture');
  await page.fill('textarea[name=note]', 'Synthetic test only');
  await click('Add record');
  await page.getByText('Synthetic test only', { exact: true }).waitFor();
  await click('Motion Library');
  await click('Archive version');
  await page.locator('label').filter({ hasText: 'Show archived versions' }).click();
  await page.locator('button.run-row').filter({ hasText: '1.0.1' }).click();
  await click('Restore version');
  await page.getByText('Archive version', { exact: true }).waitFor();
  const download = page.waitForEvent('download');
  await click('Export package');
  const saved = await download;
  const exported = JSON.parse(fs.readFileSync(await saved.path(), 'utf8'));
  assert.equal(exported.version, '1.0.1');
  const pick = page.waitForEvent('filechooser');
  await click('Import package');
  await (
    await pick
  ).setFiles({
    name: 'copy.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({ ...exported, name: 'restored-test' })),
  });
  await page.locator('h2').filter({ hasText: 'restored-test' }).waitFor();
  assert.equal(await page.locator('.motion-report code').first().textContent(), exported.policy_sha256);
  for (const width of [1440, 1024, 390]) {
    await page.setViewportSize({ width, height: 815 });
    assert.ok(
      await page.evaluate(() => document.body.scrollWidth <= innerWidth && document.querySelector('main').scrollWidth <= innerWidth),
    );
  }
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page.getByRole('radio', { name: 'Light', exact: true }).check();
  await page.getByRole('button', { name: 'Close settings' }).click();
  await click('Device');
  await click('Find Jetson');
  await page.locator('.device-columns').waitFor();
  assert.ok((await page.locator('main').innerText()).includes('fixture-jetson'));
  assert.ok((await page.locator('main').innerText()).includes('test-phase'));
  await page.getByText('No fresh controller snapshot.', { exact: false }).waitFor({ timeout: 6000 });
  assert.ok(!(await page.locator('main').innerText()).includes('test-phase'));
  await page.fill('input[name=label]', 'Unsaved label');
  await page.selectOption('select[name=interval]', '5');
  const refreshed = page.waitForResponse('**/api/motions/device');
  await page.getByRole('button', { name: 'Refresh', exact: true }).click();
  await refreshed;
  await page.getByText('No fresh controller snapshot.', { exact: false }).waitFor();
  assert.ok(!(await page.locator('main').innerText()).includes('test-phase'));
  assert.equal(await page.inputValue('input[name=label]'), 'Unsaved label');
  assert.equal(await page.inputValue('select[name=interval]'), '5');
  await click('Disconnect');
  assert.ok(!(await page.locator('main').innerText()).includes('fixture-jetson'));
  await page.setViewportSize({ width: 1440, height: 850 });
  await page.keyboard.press('2');
  await page.locator('.section-head').getByText('Train', { exact: true }).waitFor();
  await page.keyboard.press('Control+k');
  await page.getByRole('combobox', { name: 'Command' }).fill('Motion Library');
  await click('Open Motion Library');
  await page.locator('.motion-report').waitFor();
  await page.keyboard.press('8');
  await page.getByRole('heading', { name: 'Run program' }).waitFor();
  await page.keyboard.press('9');
  await page.getByRole('heading', { name: 'Device Manager' }).waitFor();
  assert.equal(requests, 2);
  assert.deepEqual(errors, []);
});

test('Classroom workflows, isolated scripts, device boundaries and navigation', { timeout: 180000 }, async (t) => {
  const { page, url, errors } = await studio(t);
  const button = (name) => page.getByRole('button', { name, exact: true }).first();
  const nav = (name) => page.getByRole('navigation', { name: 'Workspace' }).getByRole('button', { name, exact: true });
  const click = (name) => button(name).click();
  await page.route('**/api/motions/device', async (route) => {
    errors.push('unexpected device request');
    await route.abort();
  });
  await page.goto(url);
  await nav('Program').waitFor({ timeout: 12000 });
  await page
    .getByRole('button', { name: /Studio Arm/ })
    .first()
    .click();
  await click('Create a program');
  await page.getByRole('heading', { name: 'Program' }).waitFor();
  assert.equal(await page.getByLabel('Program robot').inputValue(), 'studio_arm');
  await click('Add move');
  const last = page.getByLabel('Joint', { exact: true }).last();
  await last.selectOption('gripper');
  assert.equal(await page.getByLabel('Position in mm').last().getAttribute('max'), '65');
  await page.getByLabel('Position in mm').last().fill('25');
  await click('Python');
  const editor = page.getByRole('textbox', { name: 'Python program' });
  await editor.waitFor();
  assert.match(await editor.innerText(), /gripper/);
  const input = async (text) => {
    await editor.focus();
    await page.keyboard.press('Control+a');
    await page.keyboard.insertText(text);
  };
  await input('move("gripper", 120, 0.5)');
  await click('Check code');
  await page
    .getByText(/Line 1 .*gripper accepts/)
    .first()
    .waitFor();
  await click('Steps');
  assert.match(await editor.innerText(), /120/);
  await input('for i in range(2):\n    move("elbow", 20 + 10 * i, 0.6)\n    log(position("elbow"))\n    home(0.6)');
  await click('Try in simulation');
  await page.locator('.motion-track').waitFor();
  assert.equal(await page.locator('.program-trace button').count(), 6);
  await page.locator('.program-trace button').nth(2).click();
  await page
    .locator('.program-output')
    .getByText(/0.600 s/)
    .first()
    .waitFor();
  await click('Steps');
  assert.ok(await editor.isVisible(), 'advanced code is preserved');
  await page.getByLabel('Program name', { exact: true }).fill('arm-lab');
  await click('Save version');
  await page.getByRole('heading', { name: 'arm-lab' }).waitFor();
  await nav('Run').click();
  await click('Run simulation');
  await page.locator('.motion-track').waitFor();
  assert.match(await page.locator('.motion-view').innerText(), /arm-lab/i);
  await nav('Motions').click();
  await click('New version');
  assert.equal(await page.getByLabel('Version', { exact: true }).inputValue(), '1.0.1');
  assert.match(await editor.innerText(), /range\(2\)/);
  await nav('Home').click();
  await page
    .getByRole('button', { name: /Studio Quadruped/ })
    .first()
    .click();
  await click('Create a program');
  await page.getByLabel('Program robot').waitFor();
  assert.equal(await page.getByLabel('Program robot').inputValue(), 'studio_quadruped');
  await click('Try in simulation');
  await page.locator('.motion-track').waitFor();
  await nav('Tools').click();
  await page.locator('.tool-list button').filter({ hasText: 'Design' }).click();
  await page.locator('.side').getByRole('heading', { name: 'Design' }).first().waitFor();
  await page.goBack();
  await page.getByLabel('Program robot').waitFor();
  await page.keyboard.press('Control+k');
  await page.getByRole('combobox', { name: 'Command' }).fill('device');
  await page.keyboard.press('Enter');
  await page.getByRole('heading', { name: 'Device Manager' }).waitFor();
  await click('Open guide');
  await page.getByText('Keyboard shortcuts', { exact: true }).click();
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.guide-panel').count(), 0);
  for (const width of [1280, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 780 });
    for (const name of ['Home', 'Program', 'Motions', 'Run', 'Device']) {
      await nav(name).click();
      await page.waitForTimeout(200);
      const sizes = await page.evaluate(() =>
        ['body', '.topbar', 'main'].map((s) => {
          const el = document.querySelector(s);
          return [el.clientWidth, el.scrollWidth];
        }),
      );
      assert.ok(
        sizes.every(([a, b]) => b <= a + 1),
        name + ' ' + width + ' ' + JSON.stringify(sizes),
      );
    }
  }
  assert.deepEqual(errors, []);
});

test('Model capabilities, draft round trip, and wheel simulation', { timeout: 125000 }, async (t) => {
  const { page, url, errors } = await studio(t);
  const click = async (name) => page.getByRole('button', { name, exact: true }).first().click();
  await page.route('**/api/motions/device', (r) => {
    errors.push('unexpected Jetson request');
    return r.abort();
  });
  await page.goto(url + '/#hangar/studio_arm');
  await click('Load for inspection');
  await page.locator('.joint-list button').filter({ hasText: 'gripper' }).click();
  assert.match(await page.locator('.anatomy-details').innerText(), /mm/);
  assert.equal(await page.getByText('Motor map', { exact: true }).count(), 0);
  assert.equal(await page.getByText('Gantry', { exact: true }).count(), 0);
  await click('Train');
  await page.getByText(/This tool evaluates balance/).waitFor();
  await click('Create a program');
  let previews = 0;
  page.on('request', (r) => {
    if (r.url().endsWith('/motions/preview')) previews++;
  });
  const range = page.getByRole('slider', { name: 'Set elbow target' });
  await range.focus();
  await range.press('ArrowRight');
  assert.notEqual(await page.getByLabel('Position in degrees').first().inputValue(), '-30');
  await page.getByLabel('Position in degrees').first().fill('33');
  await click('Add joint');
  const step = page.locator('.program-steps li').first();
  await step.getByLabel('Joint', { exact: true }).last().selectOption('gripper');
  await step.getByLabel('Position in mm').fill('32');
  assert.equal(await step.getByLabel('Joint', { exact: true }).first().locator('option[value="gripper"]').count(), 0);
  await click('Wait · Show target for step 2');
  await page.getByText('Target pose · Step 2', { exact: true }).waitFor();
  await click('Move together · Show target for step 1');
  await click('Python');
  const editor = page.getByRole('textbox', { name: 'Python program' });
  assert.match(await editor.innerText(), /pose\(\{"elbow": 33, "gripper": 32\}, 0.8\)/);
  await click('Steps');
  await page.getByLabel('Position in degrees').first().waitFor();
  await page.reload();
  assert.equal(await page.getByLabel('Position in degrees').first().inputValue(), '33');
  assert.equal(await page.getByLabel('Position in mm').inputValue(), '32');
  await click('Remove gripper from step 1');
  assert.equal(await page.getByLabel('Position in mm').count(), 0);
  assert.equal(previews, 0);
  await page.getByLabel('Program robot').selectOption('studio_rover');
  await page.getByLabel('forward', { exact: true }).first().waitFor();
  assert.equal(await page.getByLabel('left', { exact: true }).count(), 0);
  assert.equal(await page.getByRole('button', { name: 'Add move' }).count(), 0);
  await click('Try in simulation');
  await page.locator('.motion-track').waitFor();
  assert.match(await page.locator('.simulation-summary').innerText(), /mm from start/);
  assert.match(await page.locator('.program-trace').innerText(), /right_wheel.*rad\/s/);
  await click('Python');
  await page.locator('.program-snippets select').selectOption({ label: 'Heading' });
  await page
    .locator('.python-editor')
    .getByText(/heading/)
    .first()
    .waitFor();
  await click('Try in simulation');
  await page
    .locator('.program-trace')
    .getByText(/heading/)
    .first()
    .waitFor();
  await page.getByLabel('Program robot').selectOption('studio_arm');
  assert.equal(await page.getByLabel('Position in degrees').first().inputValue(), '33');
  await click('Home');
  await click('Studio Quadruped');
  await click('Load for training');
  await page.locator('.stage-readout').filter({ hasText: 'Studio Quadruped' }).waitFor();
  assert.equal(await page.getByRole('button', { name: 'New run' }).count(), 1);
  await click('Tools');
  await page.locator('.tool-list button').filter({ hasText: 'Connect' }).click();
  await page.getByText(/This model is set up for simulation only/).waitFor();
  assert.equal(await page.getByRole('button', { name: 'Arm', exact: true }).count(), 0);
  await page.route('**/api/runs', (r) =>
    r.fulfill({
      json: [
        {
          name: 'quadruped-walk',
          robot: 'studio_quadruped',
          skill: 'walk',
          steps: 200,
          total: 200,
          has_policy: true,
          score: 1,
          status: 'finished',
          running: false,
        },
      ],
    }),
  );
  await page.route('**/api/runs/quadrupe*/policy.json', (r) => r.fulfill({ json: { design: {}, skill: 'walk' } }));
  await page.route('**/api/runs/quadrupe*/evaluation', (r) => r.fulfill({ json: { testing: false, report: null } }));
  await page.keyboard.press('5');
  await page.getByRole('heading', { name: 'Evaluate', exact: true }).waitFor({ timeout: 5000 });
  await page.getByRole('button', { name: 'Test in full physics' }).waitFor();
  assert.equal(await page.getByRole('button', { name: /Run on (practice )?robot/ }).count(), 0);
  assert.equal(await page.getByText('Onboard review', { exact: true }).count(), 0);
  assert.deepEqual(errors, []);
});

test('Theme picker, keyboard preferences and previous appearance', { timeout: 90000 }, async (t) => {
  const { page, url, errors } = await studio(t);
  page.setDefaultTimeout(9000);
  const button = (name) => page.getByRole('button', { name, exact: true });
  const read = () => page.evaluate(() => [document.documentElement.dataset.skin, document.documentElement.dataset.theme]);
  const radio = (name) => page.getByRole('radio', { name, exact: true });
  await page.addInitScript(() => {
    const draw = WebGL2RenderingContext.prototype.clear;
    window.draws = 0;
    WebGL2RenderingContext.prototype.clear = function (...args) {
      ++window.draws;
      return draw.apply(this, args);
    };
  });
  await page.goto(url + '/#program/studio_arm');
  await page.getByLabel('Program name').fill('my-arm-study');
  await page.waitForFunction(() => window.draws > 0);
  await page.waitForTimeout(650);
  const before = await page.evaluate(() => window.draws);
  await page.waitForTimeout(350);
  assert.equal(await page.evaluate(() => window.draws), before, 'The paused player only redraws after a change.');
  assert.deepEqual(await read(), ['education', 'dark']);
  await button('Settings').click();
  await radio('Futuristic').check();
  await radio('Light').check();
  await page.getByLabel('Single-key shortcuts').uncheck();
  await page.getByLabel('Reduce motion').check();
  await page.getByLabel('Code text size').selectOption('18');
  await button('Close settings').click();
  await page.keyboard.press('7');
  assert.equal(await page.getByLabel('Program name').inputValue(), 'my-arm-study');
  assert.deepEqual(await read(), ['futuristic', 'light']);
  await button('Home').click();
  const stage = page.locator('.hangar-stage');
  await stage.locator('.target.on').waitFor({ state: 'attached' });
  await page.waitForTimeout(400);
  const steady = await page.evaluate(() => window.draws);
  await page.waitForTimeout(350);
  assert.equal(await page.evaluate(() => window.draws), steady, 'Home should stop drawing once the reduced-motion view settles.');
  await stage.locator('canvas').dispatchEvent('dblclick');
  await page.waitForFunction((then) => window.draws > then, steady);
  await page.goto(url + '/#program/studio_arm');
  await page.reload();
  await page.locator('.program-page').waitFor();
  assert.deepEqual(await read(), ['futuristic', 'light']);
  await button('Python').click();
  await page.locator('.cm-editor').waitFor();
  assert.equal(await page.locator('.cm-editor').evaluate((el) => getComputedStyle(el).fontSize), '18px');
  await page.keyboard.press('Control+,');
  await radio('High contrast').check();
  await radio('System').check();
  assert.deepEqual(await read(), ['contrast', 'dark']);
  await page.emulateMedia({ colorScheme: 'light' });
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'light');
  for (const width of [1280, 1024, 880, 390, 320]) {
    await page.setViewportSize({ width, height: 680 });
    assert.ok(
      await page
        .locator('.settings-panel')
        .evaluate((el) => el.scrollWidth <= el.clientWidth && el.getBoundingClientRect().x > 0 && document.body.scrollWidth <= innerWidth),
    );
  }
  await button('Restore defaults').click();
  await page.keyboard.press('Escape');
  assert.deepEqual(await read(), ['education', 'light']);
  await page.keyboard.press('7');
  await page.locator('.motion-page').waitFor();
  await page.evaluate(() => {
    localStorage.removeItem('island.preferences.1');
    localStorage.setItem('isla-theme', 'dark');
  });
  await page.reload();
  await button('Settings').waitFor();
  assert.deepEqual(await read(), ['futuristic', 'dark']);
  await page.keyboard.press('Control+k');
  await page.locator('.command-field input').fill('settings');
  await page.keyboard.press('Enter');
  await radio('Education').check();
  assert.deepEqual(await read(), ['education', 'dark']);
  assert.deepEqual(errors, []);
});

test('Private drive practice captures an editable program without touching the live link', { timeout: 90000 }, async (t) => {
  const { page, url, errors } = await studio(t);
  page.setDefaultTimeout(18000);
  const button = (name) => page.getByRole('button', { name, exact: true }).first();
  await page.goto(url + '/#program/studio_rover');
  await page.getByLabel('Program name').fill('turns-in-class');
  await button('Run').click();
  await button('Drive practice').click();
  const forward = button('Forward');
  await page.getByText('Ready to drive', { exact: true }).waitFor();
  await page.keyboard.down('w');
  await page.locator('.drive-log li').first().waitFor();
  await page.keyboard.press('Escape');
  await page.locator('.drive-log li').filter({ hasText: 'Wait' }).waitFor({ timeout: 2500 });
  await page.keyboard.up('w');
  const position = await button('Turn left').boundingBox();
  await page.mouse.move(position.x + 10, position.y + 10);
  await page.mouse.down();
  await page.locator('.drive-log li').nth(2).waitFor();
  await page.mouse.up();
  await page.locator('.drive-log li').nth(3).waitFor();
  await forward.focus();
  await page.keyboard.press('Enter');
  await page.locator('.drive-log li').nth(5).waitFor();
  await page.keyboard.down('w');
  await page.locator('.drive-log li').nth(6).waitFor();
  await page.evaluate(() => window.dispatchEvent(new Event('blur')));
  await page.keyboard.up('w');
  await page.locator('.drive-log li').nth(7).waitFor();
  await button('Route').click();
  await page.getByRole('img', { name: /Route from start/ }).waitFor();
  const end = await page.locator('.drive-time').textContent();
  await page.waitForTimeout(300);
  assert.equal(await page.locator('.drive-time').textContent(), end);
  for (const width of [1366, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 750 });
    assert.ok(
      await page.evaluate(() => document.body.scrollWidth <= innerWidth && document.querySelector('main').scrollWidth <= innerWidth),
      String(width),
    );
  }
  await button('Edit recording').click();
  assert.equal(await page.getByLabel('Program name').inputValue(), 'my-drive');
  assert.equal(await page.locator('.program-steps li').count(), 8);
  await button('Python').click();
  const text = await page.locator('.cm-content').innerText();
  assert.match(text, /drive\(.+forward=0\.25/);
  assert.match(text, /turn=1/);
  assert.match(text, /wait\(0\.4\)/);
  await button('Save version').click();
  await page.getByRole('heading', { name: 'my-drive' }).waitFor();
  await button('Run').click();
  await button('Run simulation').click();
  await page.locator('.motion-track').waitFor();
  await button('Program').click();
  assert.equal(await page.getByLabel('Program name').inputValue(), 'turns-in-class');
  await page.getByLabel('Program name').fill('my-drive');
  assert.ok(await button('Save version').isDisabled());
  await button('Use 1.0.1').click();
  assert.equal(await page.getByLabel('Version', { exact: true }).inputValue(), '1.0.1');
  assert.deepEqual(errors, []);
});

test('Desktop appearance survives a fresh webview with empty storage', { timeout: 60000 }, async (t) => {
  const { page, url, errors } = await studio(t, { desktop: true });
  const button = (name) => page.getByRole('button', { name, exact: true });
  const radio = (name) => page.getByRole('radio', { name, exact: true });
  await page.goto(url + '/#program/studio_arm');
  await button('Settings').click();
  await radio('High contrast').check();
  await radio('Light').check();
  await page.getByLabel('Code text size').selectOption('20');
  await page.getByLabel('Autoplay previews').uncheck();
  await page.getByText('Saved on this computer.', { exact: true }).waitFor();
  assert.equal(await page.evaluate(() => localStorage.getItem('island.preferences.1')), null);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await button('Settings').click();
  assert.equal(await radio('High contrast').isChecked(), true);
  assert.equal(await radio('Light').isChecked(), true);
  assert.equal(await page.getByLabel('Autoplay previews').isChecked(), false);
  assert.equal(await page.getByLabel('Code text size').inputValue(), '20');
  assert.deepEqual(errors, []);
});

test('Practice clips run independently of the live robot and leave with Train', { timeout: 75000 }, async (t) => {
  const { page, url, errors } = await studio(t);
  const button = (name) => page.getByRole('button', { name, exact: true }).first();
  const stream = [];
  page.on('websocket', (s) =>
    s.on('framesent', (packet) => {
      const data = JSON.parse(String(packet.payload));
      if (data.type === 'view.frames') stream.push(data.on);
    }),
  );
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(url + '/#train');
  await page.locator('button.run-row').filter({ hasText: 'luma1-walk' }).click();
  await page.locator('.section').getByText('Practice robots', { exact: true }).first().click();
  const play = button('Play recording');
  await play.waitFor({ timeout: 6000 });
  assert.equal(stream.at(-1), false);
  await play.click();
  await button('Pause recording').waitFor();
  await page.evaluate(() => document.activeElement.blur());
  await page.keyboard.press('Space');
  await play.waitFor();
  await page.keyboard.press('r');
  assert.equal(await page.locator('.anatomy-stage').count(), 0);
  await page.keyboard.press('3');
  await page.locator('.side').getByRole('heading', { name: 'Design' }).first().waitFor();
  await page.locator('.anatomy-stage').waitFor();
  await button('Pause the simulation').waitFor();
  assert.equal(stream.at(-1), true);
  assert.deepEqual(errors, []);
});

test('Python suggestions follow joint, sensor and controller choices', { timeout: 70000 }, async (t) => {
  const { page, url, errors } = await studio(t);
  page.setDefaultTimeout(9500);
  const btn = (name) => page.getByRole('button', { name, exact: true }).first();
  const editor = page.locator('.cm-content');
  const options = page.locator('.cm-tooltip-autocomplete');
  async function suggest(text) {
    await editor.focus();
    await page.keyboard.press('Control+a');
    await page.keyboard.insertText(text);
    await page.keyboard.press('Control+Space');
    await options.waitFor();
  }
  await page.goto(url + '/#program/studio_arm');
  await btn('Python').click();
  await suggest('move("gr');
  assert.match(await options.innerText(), /gripper.*65 mm/s);
  await page.waitForTimeout(200);
  await page.keyboard.press('Enter');
  assert.equal(await editor.innerText(), 'move("gripper"');
  await page.keyboard.insertText(', 20, 0.6)');
  await page.keyboard.press('Control+Enter');
  await page.getByText(/Code checked/).waitFor();
  await page.getByLabel('Program robot').selectOption('studio_rover');
  await btn('Python').click();
  await suggest('dr');
  await options.getByText('drive', { exact: true }).click();
  assert.match(await editor.innerText(), /^drive\(1, forward=0.2, turn=0\)/);
  await suggest('log(');
  const list = await options.innerText();
  assert.match(list, /heading/);
  assert.doesNotMatch(list, /foot_load/);
  await page.keyboard.press('Escape');
  await options.waitFor({ state: 'hidden' });
  assert.deepEqual(errors, []);
});

test('Guide lessons open independently from student drafts and use no physics requests', { timeout: 90000 }, async (t) => {
  const { page, url, errors } = await studio(t);
  page.setDefaultTimeout(9000);
  const click = (name) => page.getByRole('button', { name, exact: true }).first().click();
  const checks = [];
  page.on('request', (r) => {
    if (r.method() !== 'GET' && r.url().includes('/api/')) checks.push(r.url().split('/api/')[1]);
  });
  await page.goto(url + '/#program/studio_arm');
  await page.getByLabel('Program name').fill('keep-me');
  await page.getByLabel('Position in degrees').first().fill('41');
  await click('Lessons');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.guide-panel').count(), 0);
  await click('Lessons');
  const editor = page.getByRole('textbox', { name: 'Python program' });
  await click('Make a decision');
  await editor.waitFor();
  assert.match(await editor.innerText(), /reach = 35/);
  assert.ok(page.url().endsWith('#program/studio_arm/arm-decision'));
  await editor.press('Control+a');
  await page.keyboard.insertText('wait(0.2)');
  await click('My program');
  assert.equal(await page.getByLabel('Program name').inputValue(), 'keep-me');
  assert.equal(await page.getByLabel('Position in degrees').first().inputValue(), '41');
  await click('Open guide');
  await click('Make a decision');
  assert.match(await editor.innerText(), /wait\(0.2\)/);
  await page.reload();
  assert.match(await editor.innerText(), /wait\(0.2\)/);
  await click('Original example');
  await page.getByText('Restore the original code?', { exact: true }).waitFor();
  await click('Restore example');
  assert.match(await editor.innerText(), /reach = 35/);
  for (const title of ['Make a decision', 'Measure a turn', 'Compare foot loads', 'Study a walking policy']) {
    await click('Open guide');
    await click(title);
    await page.getByRole('heading', { name: title }).waitFor();
    await click('Check code');
    await page.getByText(/Code checked/).waitFor();
  }
  await page.keyboard.press('Control+k');
  await page.getByRole('combobox', { name: 'Command' }).fill('lessons');
  await page.keyboard.press('Enter');
  await page.locator('.guide-panel').waitFor();
  assert.deepEqual(checks, Array(4).fill('motions/check'));
  assert.deepEqual(errors, []);
});
