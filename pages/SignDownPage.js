const config = require('../utils/config');
const { expect } = require('@playwright/test');

class SignDownPage {
        constructor(page) {
        this.page = page;
        
          this.ordersmenu = page.locator('//a[@title="Order"]');

        this.searchBox = page.locator('(//input[@placeholder])[2]');

        this.orderId = page.locator('//a[@target="_self"]');
        this.signdownBtn = page.locator('//button[@data-target="#signDownModal"]');
        this.fileInput = page.locator('//input[@id="attachSignDownFile"]');
        this.proceedBtn = page.locator('//button[@id="proceed"]');
    }

    async signDown() {
        console.log('Sign Down Started');

        const user = config.SigndownData;
                await this.ordersmenu.click();
        
                await this.searchBox.click();
        
                await this.page.waitForTimeout(2000);
        
                await this.searchBox.fill(user.orderId);
                 await this.page.waitForTimeout(2000);
                await this.page.keyboard.press('Enter');
        
                await this.page.waitForTimeout(2000);
        
                await this.orderId.click();
                
                 //await this.page.waitForLoadState('networkidle');
                 await this.signdownBtn.waitFor({state: 'visible',timeout: 15000});
    

    
                 await this.signdownBtn.click();
                 await this.fileInput.setInputFiles(user.receiptFile);
                 await this.page.waitForTimeout(2000);
                 await this.proceedBtn.click();

                 console.log('SignDown completed successfully');
                  

            await this.page.waitForTimeout(8000);
    }            
}

module.exports = SignDownPage;