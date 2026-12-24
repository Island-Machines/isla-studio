// Takes the pictures for the documents from the real window. Run: npm run build && npm run pictures
// The picture of the C++ program needs arduino-cli and the board package of the Uno.
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { project, studio } from '../tests/app/start.mjs'
import { b, program } from '../tests/helpers.ts'

const folder = join(import.meta.dirname, '../docs/images')
mkdirSync(folder, { recursive: true })
const only = process.argv.slice(2)
const wait = (seconds) => b('core/wait', { seconds })
const forever = (...list) => b('core/forever', { do: list })
/** A program with its start where the editor puts it */
const blocks = (list) => {
  const p = program(list)
  Object.assign(p.blocks.blocks[0], { x: 48, y: 40 })
  return { 'program.blocks.json': JSON.stringify(p) }
}

const scenes = {
  async home(page) {
    for (const name of ['Garden lamp', 'Robot for the science fair'])
      await project(
        page,
        { name, board: name.includes('Robot') ? 'rover/rover' : 'boards/uno', mode: 'blocks' },
        blocks([]),
      )
    await page.click('.rail >> text=Home')
    await page.waitForTimeout(700)
  },
  async rover(page) {
    await example(page, 'Out of the maze')
    await run(page, 5000)
  },
  async lesson(page) {
    const blink = [forever(b('parts/led-toggle', { led: 'board_led' }), wait(0.3))]
    await project(
      page,
      { name: 'Make a light blink', board: 'boards/uno', mode: 'blocks', lesson: 'learn/blink' },
      blocks(blink),
    )
    await run(page, 3000)
  },
  async plotter(page) {
    await example(page, 'Weather station')
    await page.click('#tab-plotter')
    await run(page, 1500)
    const slider = page.locator('.slider').first()
    for (const key of ['ArrowRight', 'ArrowLeft', 'ArrowRight'])
      for (let i = 0; i < 9; i++) {
        await slider.press(key)
        await page.waitForTimeout(260)
      }
  },
  async code(page) {
    await example(page, 'Servo sweep in C++')
    await run(page, 3000)
  },
  async luma(page) {
    await example(page, 'Luma-1 on patrol')
    await run(page, 6500)
  },
  async block(page) {
    await page.click('.rail >> text=Add-ons')
    await page.click('[aria-label="Make your own"]')
    await page.click('[role=menuitem]:has-text("A block")')
    await page.waitForTimeout(1500)
  },
  async wiring(page) {
    await example(page, 'Night light')
    await page.locator('[aria-label^="How to connect"]').first().click()
    await page.locator('.part').nth(1).hover()
    await page.waitForTimeout(400)
    return page.locator('.stage-place')
  },
}
async function example(page, name) {
  await page.click('.rail >> text=Learn')
  await page.click(`.list-main:has(strong:text-is("${name}"))`)
  await page.waitForSelector('.program')
  await page.waitForTimeout(1500)
}
async function run(page, time) {
  await page.click('.run')
  await page.waitForSelector('.stop[data-live]')
  await page.waitForTimeout(time)
}

for (const [name, scene] of Object.entries(scenes)) {
  if (only.length && !only.includes(name)) continue
  await studio(
    async (page) => {
      await page.evaluate(() => window.island.call('settings', { theme: 'dark' }))
      await page.waitForTimeout(500)
      const place = (await scene(page)) ?? page
      await place.screenshot({ path: join(folder, `${name}.png`) })
    },
    1280,
    800,
  )
  console.log(`docs/images/${name}.png`)
}
