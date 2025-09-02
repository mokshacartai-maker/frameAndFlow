import { test, expect } from '@playwright/test'

test.describe('Contact Page', () => {
  test('should load the contact page successfully', async ({ page }) => {
    await page.goto('/contact')
    
    // Check that the page title is correct
    await expect(page).toHaveTitle(/Contact Us/)
    
    // Check that the main heading is visible
    await expect(page.getByRole('heading', { name: "Let's Work Together" })).toBeVisible()
  })

  test('should have a working contact form', async ({ page }) => {
    await page.goto('/contact')
    
    // Check that form fields are present
    await expect(page.getByLabel('Name *')).toBeVisible()
    await expect(page.getByLabel('Email *')).toBeVisible()
    await expect(page.getByLabel('Company')).toBeVisible()
    await expect(page.getByLabel('Message *')).toBeVisible()
    
    // Check that submit button is present
    await expect(page.getByRole('button', { name: 'Send Message' })).toBeVisible()
  })

  test('should validate required form fields', async ({ page }) => {
    await page.goto('/contact')
    
    // Try to submit form without filling required fields
    await page.getByRole('button', { name: 'Send Message' }).click()
    
    // Check that required field validation works
    await expect(page.getByLabel('Name *')).toHaveAttribute('required')
    await expect(page.getByLabel('Email *')).toHaveAttribute('required')
    await expect(page.getByLabel('Message *')).toHaveAttribute('required')
  })

  test('should have contact information', async ({ page }) => {
    await page.goto('/contact')
    
    // Check that contact information is displayed
    await expect(page.getByText('hello@frameflow.com')).toBeVisible()
    await expect(page.getByText('+1 (555) 123-4567')).toBeVisible()
    await expect(page.getByText('San Francisco, CA')).toBeVisible()
  })

  test('should have social media links', async ({ page }) => {
    await page.goto('/contact')
    
    // Check that social media links are present
    await expect(page.getByRole('link', { name: 'LinkedIn' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Instagram' })).toBeVisible()
  })

  test('should have FAQ section', async ({ page }) => {
    await page.goto('/contact')
    
    // Check that FAQ section is present
    await expect(page.getByRole('heading', { name: 'Frequently Asked Questions' })).toBeVisible()
    
    // Check that FAQ items are present
    await expect(page.getByText('How long does a typical project take?')).toBeVisible()
  })
})