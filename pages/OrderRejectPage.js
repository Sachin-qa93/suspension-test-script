const { expect } = require('@playwright/test');
const config = require('../utils/config');
class OrderRejectPage {

    constructor(page) {
       this.page = page; 
       this.ordersmenu = page.locator('//a[@title="Order"]');
        //this.awaitingApproval = page.locator('//input[@id="APP_AWAITING_APPR"]');
        this.searchButton = page.locator('(//input[@placeholder])[2]');
        this.OrderId = page.locator('//a[@target="_self"]');
        this.rejectBtn = page.locator('//button[@id="reject_suspension"]');
        this.radioBtn = page.locator('(//input[@type="radio"])[3]');
        this.rejectsusBtn = page.locator('//button[@id="rejectSuspensionBtn"]');
        this.okBtn = page.locator('//button[@data-bb-handler="confirm"]');
    }


    // METHODS

    async OrderRejectFlow() {
      const user = config.orderRejectData;
       await this.ordersmenu.click();  
       //await this.page.waitForLoadState('domcontentloaded');
      
       await this.page.waitForTimeout(3000);
       await this.searchButton.fill(user.orderId);
       await this.page.waitForTimeout(3000);
       await this.OrderId.click();
      await this.rejectBtn.click({State:'visible', timeout: 5000});
      await this.radioBtn.click({State:'visible',timeout:2000});
      await this.rejectsusBtn.click();
      await this.okBtn.click({State:'visible',timeout:2000});

      // await this.page.pause();
      await this.page.waitForTimeout(7000);



    }

}

module.exports = OrderRejectPage;
