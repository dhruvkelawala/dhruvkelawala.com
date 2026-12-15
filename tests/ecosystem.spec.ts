import { expect, test } from '@playwright/test'
import { checks } from '../src/garden/checks'
import { advance, plots, startGarden, tend, weeds } from '../src/garden/ecosystem'

test('every species has a distinct mistake and a working counterexample', () => {
  expect(new Set(weeds.map(check => check.id)).size).toBe(19)
  expect(new Set(weeds.map(check => check.name)).size).toBe(19)
  expect(plots.map(plot => plot.length)).toEqual([7, 6, 6])
  for (const check of checks) {
    expect(check.examples[1].valid, check.name).toBe(false)
    expect(check.examples[2].valid, check.name).toBe(true)
  }
})

test('each bed cycles independently, including when a single species remains', () => {
  const held = startGarden([])
  let garden = held
  const seen = new Set<string>()
  for (let tick = 0; tick < 200; tick++) {
    garden = advance(garden, false, [1])
    expect(garden.beds[1]).toBe(held.beds[1])
    for (const plot of garden.beds) seen.add(plot.check.id)
  }
  expect(seen.size).toBe(14)
  const remaining = plots[0][1]
  const rules = weeds.filter(c => c !== remaining).map(c => c.id)
  garden = startGarden(rules)
  for (let n = 0; n < 12; n++) {
    garden = advance(garden, true)
    expect(garden.beds.map(p => p.phase)).toEqual(['weed', 'bloom', 'bloom'])
    expect(garden.beds[0].check).toBe(remaining)
  }
  garden = tend(garden, remaining, true)
  expect(advance(garden, true).beds.every(p => p.phase === 'bloom')).toBe(true)
})

test('the same mistake returns after a quick fix and stays gone after planting', () => {
  for (const check of weeds) {
    const { bed } = check
    let garden = tend(startGarden([]), check, false)
    for (let n = 0; n < 5; n++) garden = advance(garden)
    expect(garden.beds[bed].phase).toBe('seed')
    garden = advance(garden)
    expect(garden.beds[bed]).toMatchObject({ check, phase: 'weed' })
    garden = tend(garden, check, true)
    expect(garden.rules).toEqual([check.id])
    const seen = new Set<string>()
    for (let n = 0; n < 200; n++) {
      garden = advance(garden)
      const plot = garden.beds[bed]
      if (plot.phase !== 'bloom') seen.add(plot.check.id)
    }
    expect(seen.has(check.id)).toBe(false)
    expect(seen.size).toBe(plots[bed].length - 1)
  }
})

test('an unattended garden grows, with pauses for review, reading and the pause button', async ({ page }) => {
  await page.clock.install()
  await page.goto('/')
  const first = page.locator('.plot-0')
  await first.focus()
  await page.clock.runFor(26000)
  await expect(first).toHaveAccessibleName('Pull Nodding Nettle')
  await expect(page.locator('.plot-1')).toHaveAccessibleName('Pull Forkweed')
  await page.getByRole('button', { name: /Garden log/ }).click()
  await page.clock.runFor(32000)
  await expect(page.getByRole('dialog')).toContainText('Review Creeper')
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'Pause animation' }).click()
  await page.clock.runFor(32000)
  await expect(first).toHaveAccessibleName('Pull Nodding Nettle')
  await page.getByRole('button', { name: 'Play animation' }).click()
  await page.evaluate(() => window.scrollTo({ top: window.innerHeight + 200, behavior: 'instant' }))
  await page.clock.runFor(32000)
  await expect(first).toHaveAccessibleName('Pull Nodding Nettle')
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await page.clock.runFor(18000)
  await expect(first).toHaveAccessibleName('Pull The Grapevine')
})

test('a still garden can reach full bloom, reload, replay every rule and reset', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/?view=garden')
  await expect(page.locator('.gardener img').first()).toHaveAttribute('src', '/garden/human.png')
  const panel = page.getByRole('dialog')
  const log = page.getByRole('button', { name: /Garden log/ })
  let count = 0
  const order = plots[0].flatMap((_, i) => plots.flatMap(plot => plot.slice(i, i + 1)))
  for (const check of order) {
    if (count && count % 3 === 0) await page.getByRole('button', { name: 'Next run' }).click()
    await expect(page.locator('.plot')).toHaveCount(3)
    const weed = page.getByRole('button', { name: 'Pull ' + check.name })
    await expect(weed.locator('img')).toHaveAttribute('src', '/garden/' + check.id + '.png')
    await weed.click()
    if ('agent' in check) {
      await expect(panel).toContainText(check.agent)
      await panel.getByText('Plant rule').click()
      await expect(panel.getByRole('status')).toContainText(check.rule)
      await panel.getByText(check.try).click()
      await expect(panel.getByRole('status')).toContainText(check.proof)
    } else {
      await expect(panel).toContainText(check.quip)
      await expect(panel.locator('.related a')).toHaveAttribute('href', ['#tools', '#products', '#history'][check.bed])
      await panel.getByText('Plant rule').click()
      await expect(panel.getByRole('status')).toContainText('Blocked')
      await panel.getByText('Run again').click()
      await expect(panel.getByRole('status')).toContainText('Allowed')
    }
    await panel.getByText('Back to garden').click()
    count++
    await expect(page.locator('.patch')).toHaveCount(count)
    await expect(log).toHaveAccessibleName('Garden log, ' + count + ' of 19 rules planted')
    await expect(page.locator('.butterfly')).toHaveCount(count === 19 ? 3 : count >= 8 ? 2 : 1)
    for (const [selector, milestone] of [['.ladybird', 3], ['.robin', 5], ['.rabbit', 10]] as const) {
      await expect(page.locator(selector)).toHaveCount(Number(count >= milestone))
    }
  }
  await page.reload()
  await expect(page.locator('.plot.bloom')).toHaveCount(3)
  await expect(page.locator('.patch')).toHaveCount(19)
  await expect(page.getByRole('button', { name: /^Pull / })).toHaveCount(0)
  expect(await page.locator('.scenery img').evaluateAll(images => images.every(i => (i as HTMLImageElement).naturalWidth > 0))).toBe(true)
  await log.click()
  await expect(panel).toContainText('full bloom')
  await expect(panel.locator('.entries li')).toHaveCount(19)
  await panel.getByRole('button', { name: /Scope creep/ }).click()
  await expect(panel.getByRole('status')).toContainText('Blocked')
  await expect(panel.getByRole('heading')).toBeInViewport()
  await panel.getByText('Back to garden').click()
  await log.click()
  await panel.getByText('Reset planted rules').click()
  await page.reload()
  await expect(page.locator('.plot.weed')).toHaveCount(3)
  await expect(page.locator('.patch, .butterfly, .robin, .ladybird, .rabbit')).toHaveCount(0)
})

test('earlier three-plot saves migrate once and a reset stays reset', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.setItem('dk-garden-v1', '[1,2,2,99,null]'))
  await page.reload()
  const log = page.locator('.log-trigger')
  await expect(log).toContainText('2/19')
  await log.click()
  const panel = page.getByRole('dialog')
  await panel.getByText('Next run').click()
  await expect(panel.getByRole('list', { name: 'In the garden' })).toContainText('Forkweed')
  await expect(panel.getByRole('list', { name: 'In the garden' })).toContainText('Forget-me-not')
  await panel.getByText('Planted rules (2/19)').click()
  await panel.getByRole('button', { name: /False finish/ }).click()
  await expect(panel.getByRole('status')).toContainText('Blocked')
  await page.keyboard.press('Escape')
  await log.click()
  await panel.getByText('Reset planted rules').click()
  await page.reload()
  await expect(log).toContainText('0/19')
})
