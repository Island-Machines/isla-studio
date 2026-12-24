// The first day of a beginner, in the real window. Build first: npm run build
import assert from 'node:assert/strict'
import { project, studio } from './start.mjs'

const running = '.stop[data-live]'
const text = (page, wanted) =>
  page.waitForFunction((t) => document.querySelector('.console')?.textContent.includes(t), wanted, {
    timeout: 60_000,
  })

await studio(async (page) => {
  // Every board and robot that comes with Studio is there to choose.
  for (const name of ['Rover', 'Luma-1', 'Arduino Uno', 'Jetson Orin Nano Super'])
    assert.equal(await page.locator(`.machine strong:text-is("${name}")`).count(), 1, name)

  // The first lesson opens with its steps and its blocks.
  await page.click('.rail >> text=Learn')
  await page.locator('.lessons li .button').first().click()
  await page.waitForSelector('.lesson ol li')
  await page.waitForSelector('.blocklySvg')

  // Luma-1 walks to its first corner and says so. Then Stop stops it.
  await page.click('.rail >> text=Learn')
  await page.click('.list-main:has-text("Luma-1 on patrol")')
  await page.click('.run')
  await text(page, 'Corner 1')
  await page.click('.stop')
  await page.waitForSelector(running, { state: 'detached' })

  // Stop also counts while a program is still starting.
  await page.keyboard.press('F5')
  await page.keyboard.press('Shift+F5')
  await page.waitForTimeout(1500)
  assert.equal(await page.locator(running).count(), 0, 'It ran on after Stop.')

  // Code that asks a question. The console takes the answer.
  const code = 'from island import *\n\nsay("Who are you?")\nname = read_line()\nsay("Hello", name)\n'
  await project(page, { name: 'Ask', board: 'boards/jetson-orin-nano', mode: 'code' }, { 'main.py': code })
  await page.click('.run')
  await text(page, 'Who are you?')
  await page.fill('.panel input', 'Ada')
  await page.keyboard.press('Enter')
  await text(page, 'Hello Ada')
})
console.log('The window works.')
