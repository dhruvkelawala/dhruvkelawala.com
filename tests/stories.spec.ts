import { expect, test } from '@playwright/test'
import { checks } from '../src/garden/checks'
import { stories } from '../src/garden/stories'
import { storageKey } from '../src/garden/ecosystem'

test('a completed twelve-rule save can play all seven stories without losing a rule', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/?view=garden')
  await page.evaluate(([key, value]) => localStorage.setItem(key, value),
    [storageKey, JSON.stringify(checks.map(c => c.id))])
  await page.reload()
  await expect(page.locator('.log-trigger')).toContainText('12/19')
  await expect(page.locator('.plot.weed')).toHaveCount(3)
  await page.locator('.log-trigger').click()
  await page.getByRole('button', { name: 'Play weed stories' }).click()
  const panel = page.getByRole('dialog')
  for (const story of stories) {
    await expect(panel).toHaveAccessibleName(story.name)
    await expect(panel.locator('.bubble')).toHaveText(story.agent)
    await panel.getByText('Fix once').click()
    await expect(panel.locator('.bubble')).toHaveText(story.repaired)
    await panel.getByText(story.again).click()
    await expect(panel.locator('.bubble')).toHaveText(story.agent)
    await panel.getByText('Plant rule').click()
    await expect(panel.locator('.bubble')).toHaveText(story.fixed)
    await panel.getByText(story.try).click()
    await expect(panel.locator('.bubble')).toHaveText(story.otherReply)
    if (story.id === 'phase') {
      await expect(panel.locator('.prop img[src="/garden/bloom.png"]')).toHaveCount(9)
      await expect(panel.locator('.prop img[src="/garden/hole.png"]')).toHaveCount(3)
    }
    await panel.getByText('Behind the weed').click()
    if ('link' in story) await expect(panel.locator('details a')).toHaveAttribute('href', story.link)
    await panel.getByRole('button', { name: 'Next weed' }).click()
  }
  await expect(panel.locator('.story-count')).toHaveText('7/7 planted')
  await panel.getByText('Replay').click()
  await expect(panel.locator('.bubble')).toHaveText(stories[0].agent)
  await panel.getByText('See rule').click()
  await expect(panel.locator('.bubble')).toHaveText(stories[0].fixed)
  await page.reload()
  await expect(page.locator('.log-trigger')).toContainText('19/19')
  await expect(page.locator('.plot.bloom')).toHaveCount(3)
})

test('story picker, one-off repairs and final frames work on a narrow paused garden', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Pause animation' }).click()
  await page.getByRole('button', { name: 'Pull Nodding Nettle' }).click()
  const panel = page.getByRole('dialog')
  await expect(panel.locator('.fall')).toBeHidden()
  await expect(panel.locator('.eaten')).toBeVisible()
  await panel.getByText('Fix once').click()
  await expect(panel.locator('img[src="/garden/fence.png"]')).toBeVisible()
  for (const story of stories.slice(1)) {
    await panel.getByRole('button', { name: story.name }).click()
    await expect(panel).toHaveAccessibleName(story.name)
    await panel.evaluate(async el => Promise.all([...el.querySelectorAll('img')].map(img => img.decode())))
    expect(await panel.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
    expect(await panel.evaluate(el => el.querySelector('.request')!.getBoundingClientRect().bottom <
      el.querySelector('.bubble')!.getBoundingClientRect().top)).toBe(true)
  }
  await panel.getByRole('button', { name: 'Nodding Nettle' }).click()
  await expect(panel.getByText('Ask why again')).toBeVisible()
  await panel.getByText('Plant rule').click()
  await panel.getByText('Ask for removal').click()
  await expect(panel.locator('.eaten')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.locator('.log-trigger')).toContainText('1/19')
})
