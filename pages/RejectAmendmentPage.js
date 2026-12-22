const { expect } = require('@playwright/test');
const config = require('../utils/config');
class RejectAmendmentPage {

    constructor(page) {
       this.page = page; 
       this.ordersmenu = page.locator('//a[@title="Order"]');
        this.searchButton = page.locator('(//input[@placeholder])[2]');
        this.OrderId = page.locator('//a[@target="_self"]');
        this.rejectBtn1 = page.locator('//button[@id="reject_change_request"]');
        this.reasonArea = page.locator('//textarea[@id="changeRequestRejectReason"]');
        this.rejectBtn2 = page.locator('//button[@id="rejectChangeRequestBtn"]');
       
          this.orderRefLink = page.locator('(//a[@href="javascript:void(0);"])[2]');
    }


    // METHODS

    async rejectAmendmentFlow() {
        const user = config.RejectamendmentData;
       await this.ordersmenu.click();  
       await this.page.waitForLoadState('domcontentloaded');
       await this.page.waitForTimeout(3000);
       await this.searchButton.fill(user.suspensionId);
       await this.page.waitForTimeout(3000);
       await this.OrderId.click();
       await this.rejectBtn1.click();
       await this.reasonArea.fill(user.reasonForRejection);
       await this.rejectBtn2.click();
     
      await this.page.waitForTimeout(5000);
      

    }
    async getOrderReference() {
       await this.orderRefLink.waitFor({ state: 'visible', timeout: 20000 });
        const refText = await this.orderRefLink.textContent();
        return refText.trim();
       
    }
}

module.exports = RejectAmendmentPage;
