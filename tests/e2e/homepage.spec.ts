import { test, expect } from '@playwright/test'

test.describe('Homepage', () => {
  test('should load the homepage successfully', async ({ page }) => {
    await page.goto('/')
    
    // Check that the page title is correct
    await expect(page).toHaveTitle(/Frame & Flow/)
    
    // Check that the main heading is visible
    await expect(page.getByRole('heading', { name: 'Frame & Flow' })).toBeVisible()
    
    // Check that the tagline is visible
    await expect(page.getByText('Where creativity meets clarity')).toBeVisible()
  })

  test('should have working navigation links', async ({ page }) => {
    await page.goto('/')
    
    // Test navigation links
    await page.getByRole('link', { name: 'About' }).click()
    await expect(page).toHaveURL('/about')
    
    await page.getByRole('link', { name: 'Portfolio' }).click()
    await expect(page).toHaveURL('/portfolio')
    
    await page.getByRole('link', { name: 'Services' }).click()
    await expect(page).toHaveURL('/services')
    
    await page.getByRole('link', { name: 'Blog' }).click()
    await expect(page).toHaveURL('/blog')
    
    await page.getByRole('link', { name: 'Contact' }).click()
    await expect(page).toHaveURL('/contact')
  })

  test('should have working CTA buttons', async ({ page }) => {
    await page.goto('/')
    
    // Test "View Our Work" button
    await page.getByRole('link', { name: 'View Our Work' }).click()
    await expect(page).toHaveURL('/portfolio')
    
    await page.goBack()
    
    // Test "Start a Project" button
    await page.getByRole('link', { name: 'Start a Project' }).click()
    await expect(page).toHaveURL('/contact')
  })

  test('should be responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')
    
    // Check that mobile menu button is visible
    await expect(page.getByRole('button', { name: 'Toggle navigation menu' })).toBeVisible()
    
    // Check that main content is still visible
    await expect(page.getByRole('heading', { name: 'Frame & Flow' })).toBeVisible()
  })

  test('should have proper accessibility features', async ({ page }) => {
    await page.goto('/')
    
    // Check for skip link
    await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeVisible()
    
    // Check that main content has proper landmark
    await expect(page.getByRole('main')).toBeVisible()
    
    // Check that navigation has proper landmark
    await expect(page.getByRole('navigation')).toBeVisible()
  })
})