const { expect } = require('@playwright/test');
const config = require('../utils/config');
class RefundProcessPage {

    constructor(page) {
       this.page = page; 
     this.refundTab = page.locator('//a[@title="Refund"]');
     this.searchBar = page.locator('//input[@type="search"]');
    this.processBtn1 = page.locator('(//button[@type="button"])[5]');
    this.processBtn2 = page.locator('//button[@id="saveRefund"]');
    this.confirmBtn = page.locator('(//button[@class="btn btn-outline-info"])[2]');
    }


    // METHODS

    async RefundFlow() {
      const user = config.RefundData;
    await this.refundTab.click();
     await this.page.waitForTimeout(2000);
     await this.searchBar.fill(user.orderId);
       await this.page.waitForTimeout(2000);
       await this.processBtn1.click();
       await this.processBtn2.click({State: 'visible', timeout: 5000});

       await this.confirmBtn.click({State: 'visible', timeout: 5000});
       await this.page.waitForTimeout(5000);
       console.log('Refund processed Successfully ');
      // await this.page.pause();

       



    }

}

module.exports = RefundProcessPage;