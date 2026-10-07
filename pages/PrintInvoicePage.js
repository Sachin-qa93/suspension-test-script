const { expect } = require('@playwright/test');
const config = require('../utils/config');
class PrintInvoicePage {

    constructor(page) {
       this.page = page; 
       this.ordersmenu = page.locator('//a[@title="Order"]');
        //this.awaitingApproval = page.locator('//input[@id="APP_AWAITING_APPR"]');
        this.searchButton = page.locator('(//input[@placeholder])[2]');
        this.OrderId = page.locator('//a[@target="_self"]');
        this.printinvoiceBtn = page.locator('//button[@id="print_invoice"]');
       
    }


    // METHODS

    async printInvoiceFlow() {
      const user = config.printInvoiceData;
       await this.ordersmenu.click();  
       //await this.page.waitForLoadState('domcontentloaded');
      
       await this.page.waitForTimeout(3000);
       await this.searchButton.fill(user.orderId);
       await this.page.waitForTimeout(3000);
       await this.OrderId.click();
       await this.page.waitForTimeout(3000);
       await this.printinvoiceBtn.click({state:'visible',timeout:3000});
        await this.page.waitForTimeout(5000);
     
      //await this.page.pause();

    }

}

module.exports = PrintInvoicePage;
