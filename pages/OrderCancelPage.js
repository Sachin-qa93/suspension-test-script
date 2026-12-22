const { expect } = require('@playwright/test');
const config = require('../utils/config');
class OrderCancelPage {

    constructor(page) {
       this.page = page; 
       this.ordersmenu = page.locator('//a[@title="Order"]');
        //this.awaitingApproval = page.locator('//input[@id="APP_AWAITING_APPR"]');
        this.searchButton = page.locator('(//input[@placeholder])[2]');
        this.OrderId = page.locator('//a[@target="_self"]');
        this.cancelBtn = page.locator('//button[@id="cancel_btn"]');
        this.CancelDate = page.locator('//input[@id="cancelDateInput"]');
        this.confirmBtn1 = page.locator('//button[@id="scheduleCancel"]');
        this.confirmBtn2 = page.locator('//button[@data-bb-handler="confirm"]');
        this.okBtn = page.locator('//button[@data-bb-handler="confirm"]');
        this.orderReferenceLink = page.locator('(//a[@href="javascript:void(0);"])[2]');
    }


    // METHODS

    async OrderCancelFlow() {
      const user = config.orderCancelData;
       await this.ordersmenu.click();  
       //await this.page.waitForLoadState('domcontentloaded');
      
       await this.page.waitForTimeout(3000);
       await this.searchButton.fill(user.orderId);
       await this.page.waitForTimeout(3000);
       await this.OrderId.click();
      await this.page.waitForTimeout(2000);
       await this.cancelBtn.click({state: 'visible',timeout:3000});
        await this.CancelDate.fill(user.cancelDate);
       await this.page.waitForTimeout(5000);
       await this.confirmBtn1.click();
       await this.confirmBtn2.click({state: 'visible',timeout:3000});
       await this.okBtn.click({state: 'visible',timeout:3000});

       //await this.page.pause();
      await this.page.waitForTimeout(5000);



    }
 async getOrderReference() {
        await expect(this.orderReferenceLink).toBeVisible();
        return (await this.orderReferenceLink.textContent()).trim();
    }
}

module.exports = OrderCancelPage ;
