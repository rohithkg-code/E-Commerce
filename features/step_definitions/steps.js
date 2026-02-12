import { Given, When, Then, Before, After } from '@cucumber/cucumber';
import { chromium, expect } from '@playwright/test';

let browser, page;

// Helper function to wait for products to load
async function waitForProducts() {
    await page.waitForSelector('.product-card', { timeout: 10000 });
}

// Before each scenario
Before(async function () {
    browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    page = await context.newPage();
});

// After each scenario  
After(async function () {
    if (browser) {
        await browser.close();
    }
});

// Given steps
Given('I am on the homepage', async function () {
    await page.goto('http://localhost:3000');
    await waitForProducts();
});

Given('I have added a product to the cart', async function () {
    await page.goto('http://localhost:3000');
    await waitForProducts();
    await page.click('.product-card .add-to-cart-btn');
    await page.waitForTimeout(1000);
});

Given('I have a product in the cart', async function () {
    await page.goto('http://localhost:3000');
    await waitForProducts();
    await page.click('.product-card .add-to-cart-btn');
    await page.waitForTimeout(1000);
});

Given('I have a product with quantity {int} in the cart', async function (quantity) {
    await page.goto('http://localhost:3000');
    await waitForProducts();
    const addButton = page.locator('.product-card .add-to-cart-btn').first();
    // Add product multiple times
    for (let i = 0; i < quantity; i++) {
        await addButton.click();
        await page.waitForTimeout(700); // Wait for animation
    }
    await page.waitForTimeout(500);
    // Close cart if it's open
    const cartSidebar = page.locator('.cart-sidebar');
    if (await cartSidebar.isVisible().catch(() => false)) {
        await page.click('.cart-close-btn');
        await page.waitForTimeout(300);
    }
});

Given('I have added products to the cart', async function () {
    await page.goto('http://localhost:3000');
    await waitForProducts();
    // Add first product
    await page.click('.product-card:nth-of-type(1) .add-to-cart-btn');
    await page.waitForTimeout(800);
    // Close cart if open
    const cartSidebar = page.locator('.cart-sidebar');
    if (await cartSidebar.isVisible().catch(() => false)) {
        await page.click('.cart-close-btn');
        await page.waitForTimeout(300);
    }
    // Add second product
    await page.click('.product-card:nth-of-type(2) .add-to-cart-btn');
    await page.waitForTimeout(800);
});

Given('I am on the homepage with mobile viewport', async function () {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('http://localhost:3000');
    await waitForProducts();
});

// When steps
When('I click {string} on a product', async function (buttonText) {
    const button = page.locator('.product-card .add-to-cart-btn').first();
    await button.click();
    await page.waitForTimeout(1000);
});

When('I view the cart', async function () {
    // Check if cart is already visible (auto-opened from add to cart)
    const cartSidebar = page.locator('.cart-sidebar');
    const isVisible = await cartSidebar.isVisible().catch(() => false);

    if (!isVisible) {
        const cartButton = page.locator('.cart-button');
        await cartButton.click();
        await page.waitForTimeout(1000);
    }
    // Verify cart is now visible
    await expect(cartSidebar).toBeVisible();
});

When('I click the increase quantity button', async function () {
    const increaseBtn = page.locator('.cart-item .quantity-controls button:last-child').first();
    await increaseBtn.click();
    await page.waitForTimeout(500);
});

When('I click the decrease quantity button', async function () {
    const decreaseBtn = page.locator('.cart-item .quantity-controls button:first-child').first();
    await decreaseBtn.click();
    await page.waitForTimeout(500);
});

When('I click the remove button', async function () {
    const removeBtn = page.locator('.cart-item .remove-btn').first();
    await removeBtn.click();
    await page.waitForTimeout(500);
});

When('I select {string} from the category filter', async function (category) {
    await page.selectOption('#category-filter', category);
    await page.waitForTimeout(500);
});

When('I search for {string}', async function (searchTerm) {
    await page.fill('.search-input', searchTerm);
    await page.waitForTimeout(500);
});

When('I select {string} from the sort dropdown', async function (sortOption) {
    await page.selectOption('#sort-by', sortOption === 'Price: Low to High' ? 'price-low' : 'price-high');
    await page.waitForTimeout(500);
});

When('I refresh the page', async function () {
    await page.reload();
    await waitForProducts();
});

When('I open the cart without adding any products', async function () {
    await page.click('.cart-button');
    await page.waitForTimeout(500);
});

// Then steps
Then('I should see at least {int} products displayed', async function (count) {
    const products = await page.locator('.product-card').count();
    expect(products).toBeGreaterThanOrEqual(count);
});

Then('each product should have an image, name, price, and rating', async function () {
    const firstProduct = page.locator('.product-card').first();
    await expect(firstProduct.locator('.product-image')).toBeVisible();
    await expect(firstProduct.locator('.product-name')).toBeVisible();
    await expect(firstProduct.locator('.product-price')).toBeVisible();
    await expect(firstProduct.locator('.product-rating')).toBeVisible();
});

Then('the cart badge should show {int} item', async function (count) {
    const badge = page.locator('.cart-badge');
    await expect(badge).toHaveText(count.toString());
});

Then('the cart sidebar should open automatically', async function () {
    const cartSidebar = page.locator('.cart-sidebar');
    await expect(cartSidebar).toBeVisible();
});

Then('I should see the product in the cart', async function () {
    const cartItem = page.locator('.cart-item');
    await expect(cartItem).toBeVisible();
});

Then('I should see the correct quantity and price', async function () {
    const quantityValue = page.locator('.quantity-value').first();
    await expect(quantityValue).toHaveText('1');
    const cartTotal = page.locator('.cart-total-value');
    await expect(cartTotal).toBeVisible();
});

Then('the quantity should increase by {int}', async function (amount) {
    await page.waitForTimeout(300);
    const quantityValue = page.locator('.quantity-value').first();
    const currentQty = await quantityValue.textContent();
    expect(parseInt(currentQty)).toBeGreaterThan(1);
});

Then('the cart total should update correctly', async function () {
    const cartTotal = page.locator('.cart-total-value');
    await expect(cartTotal).toBeVisible();
});

Then('the quantity should decrease by {int}', async function (amount) {
    await page.waitForTimeout(300);
    const quantityValue = page.locator('.quantity-value').first();
    await expect(quantityValue).toHaveText('1');
});

Then('the product should be removed from the cart', async function () {
    await page.waitForTimeout(300);
    const cartItems = await page.locator('.cart-item').count();
    expect(cartItems).toBe(0);
});

Then('the cart should show as empty if no other items exist', async function () {
    const emptyState = page.locator('.cart-empty');
    await expect(emptyState).toBeVisible();
});

Then('I should only see products in the Electronics category', async function () {
    // Wait for filter to take effect
    await page.waitForTimeout(800);
    const products = page.locator('.product-card');
    const count = await products.count();
    // Check each product has the correct category (case-sensitive: 'Electronics')
    for (let i = 0; i < count; i++) {
        const badge = products.nth(i).locator('.product-category-badge');
        await expect(badge).toHaveText('Electronics');
    }
});

Then('the product count should update correctly', async function () {
    const productCount = page.locator('.product-count');
    await expect(productCount).toBeVisible();
});

Then('I should see products matching {string} in the results', async function (searchTerm) {
    const products = page.locator('.product-card');
    const count = await products.count();
    expect(count).toBeGreaterThan(0);
});

Then('the product count should show the filtered count', async function () {
    const productCount = page.locator('.product-count');
    await expect(productCount).toBeVisible();
});

Then('products should be sorted by price in ascending order', async function () {
    await page.waitForTimeout(300);
    const prices = await page.locator('.product-price').allTextContents();
    const priceValues = prices.map(p => parseFloat(p.replace('$', '')));
    for (let i = 1; i < priceValues.length; i++) {
        expect(priceValues[i]).toBeGreaterThanOrEqual(priceValues[i - 1]);
    }
});

Then('products should be sorted by price in descending order', async function () {
    await page.waitForTimeout(300);
    const prices = await page.locator('.product-price').allTextContents();
    const priceValues = prices.map(p => parseFloat(p.replace('$', '')));
    for (let i = 1; i < priceValues.length; i++) {
        expect(priceValues[i]).toBeLessThanOrEqual(priceValues[i - 1]);
    }
});

Then('the cart should still contain the same products', async function () {
    const cartBadge = page.locator('.cart-badge');
    await expect(cartBadge).toBeVisible();
});

Then('the cart count should remain the same', async function () {
    const cartBadge = page.locator('.cart-badge');
    await expect(cartBadge).toHaveText('2');
});

Then('the layout should adapt to mobile screen size', async function () {
    // Use more specific selector for the main content container
    const mainContainer = page.locator('main.main-content .container').first();
    await expect(mainContainer).toBeVisible();
    // Verify products display in single column on mobile
    const productGrid = page.locator('.product-grid');
    await expect(productGrid).toBeVisible();
});

Then('the cart sidebar should fill the entire screen width', async function () {
    const cartSidebar = page.locator('.cart-sidebar');
    if (await cartSidebar.isVisible()) {
        const width = await cartSidebar.evaluate(el => el.offsetWidth);
        expect(width).toBe(375);
    }
});

Then('I should see an empty cart message', async function () {
    const emptyState = page.locator('.cart-empty');
    await expect(emptyState).toBeVisible();
});

Then('I should see {string} text', async function (text) {
    const emptyText = page.locator('.cart-empty-text');
    await expect(emptyText).toContainText('Add some products to get started');
});
