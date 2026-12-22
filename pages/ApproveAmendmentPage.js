const { expect } = require('@playwright/test');
const config = require('../utils/config');
class ApproveAmendmentPage {

    constructor(page) {
        this.page = page;
        this.ordersMenu = page.locator('//a[@title="Order"]');
        this.searchInput = page.locator('(//input[@placeholder])[2]');
        this.approveButton = page.locator('#approve_change_request');
        this.confirmButton = page.locator('#approveChangeRequestBtn');
        this.orderReferenceLink = page.locator('(//a[@href="javascript:void(0);"])[2]');
    }


    // METHODS

    async approveAmendmentFlow() {
        const user = config.ApproveAmendmentData;
        await this.ordersMenu.click();
        await expect(this.searchInput).toBeVisible();

        await this.searchInput.fill(user.suspensionId);
        const orderResult = this.page.getByRole('link', {
            name: user.suspensionId,
            exact: true,
        });
        await expect(orderResult).toBeVisible();
        await orderResult.click();
            await this.page.waitForTimeout(2000);

        await expect(this.approveButton).toBeVisible();
        await this.approveButton.click();
        await expect(this.confirmButton).toBeVisible();
        await this.confirmButton.click();

        // The application closes the confirmation dialog when the approval is accepted.
        await expect(this.confirmButton).toBeHidden();
    }

    async getOrderReference() {
        await expect(this.orderReferenceLink).toBeVisible();
        return (await this.orderReferenceLink.textContent()).trim();
    }
}

module.exports = ApproveAmendmentPage;
