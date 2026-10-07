const { expect } = require('@playwright/test');
const config = require('../utils/config');
class BulkPrintPage {

    constructor(page) {
       this.page = page; 
       this.bulkprintTab =  page.locator('//a[@title="Bulk print"]');
       this.searchBar = page.locator('//input[@type="search"]');
       this.PrintbatchBtn = page.locator('//button[@class="form__button pull-left _printBatch"]');
    }


    // METHODS

    async BulkPrintFlow() {
     const user = config.BulkPrintData;
       await this.bulkprintTab.click();
      await this.searchBar.fill(user.orderId);
      await this.page.waitForTimeout(3000);
      await this.PrintbatchBtn.click();
      await this.page.waitForTimeout(5000);
        console.log('order print Successfully and removed from bulk print ');
       //await this.page.pause();

       



    }

}

module.exports = BulkPrintPage;
