// spec: spec/saucedemo.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { signIn } from '../helpers';

test.describe('Inventory and product browsing', () => {
  test('All four product sort options order inventory correctly', async ({ page }) => {
    await signIn(page);
    const sort = page.getByLabel('Sort products');
    const names = page.locator('.inventory_item_name');
    const prices = page.locator('.inventory_item_price');

    // 1. Select all four sort options and compare the resulting order.
    await sort.selectOption('az');
    const ascendingNames = await names.allTextContents();
    expect(ascendingNames).toEqual([...ascendingNames].sort((a, b) => a.localeCompare(b)));

    await sort.selectOption('za');
    const descendingNames = await names.allTextContents();
    expect(descendingNames).toEqual([...descendingNames].sort((a, b) => b.localeCompare(a)));

    await sort.selectOption('lohi');
    const lowToHigh = (await prices.allTextContents()).map((price) => Number(price.replace('$', '')));
    expect(lowToHigh).toEqual([...lowToHigh].sort((a, b) => a - b));

    await sort.selectOption('hilo');
    const highToLow = (await prices.allTextContents()).map((price) => Number(price.replace('$', '')));
    expect(highToLow).toEqual([...highToLow].sort((a, b) => b - a));
  });
});
