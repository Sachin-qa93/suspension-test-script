const { expect } = require('@playwright/test');
const config = require('../utils/config');
class ApproveRenewalPage {

    constructor(page) {
       this.page = page; 
       this.ordersmenu = page.locator('//a[@title="Order"]');
        this.searchButton = page.locator('(//input[@placeholder])[2]');
        this.OrderId = page.locator('//a[@target="_self"]');
        this.approveBtn = page.locator('//button[@id="approve_change_request"]');
        this.confirmBtn = page.locator('//button[@id="approveChangeRequestBtn"]');
        this.orderRefLink = page.locator('(//a[@href="javascript:void(0);"])[2]');
    }


    // METHODS

    async ApproveRenewalFlow() {
        const user = config.ApproverenewalData;
       await this.ordersmenu.click();  
       await this.page.waitForLoadState('domcontentloaded');
       await this.page.waitForTimeout(3000);
       await this.searchButton.fill(user.suspensionId);
       await this.page.waitForTimeout(3000);
       await this.OrderId.click();
     await this.page.waitForTimeout(2000);

       //await expect(this.approveBtn).toBeVisible({timeout: 10000}); 
       await this.approveBtn.click();
       await expect(this.confirmBtn).toBeVisible({timeout: 10000});
       await this.confirmBtn.click();
       await this.page.waitForTimeout(2000);

    }
     async getOrderReference() {
        await this.orderRefLink.waitFor({ state: 'visible', timeout: 20000 });
        const refText = await this.orderRefLink.textContent();
        return refText.trim();
    
    
    }
}

module.exports = ApproveRenewalPage;
