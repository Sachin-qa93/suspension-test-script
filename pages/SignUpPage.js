const config = require('../utils/config');
const { expect } = require('@playwright/test');

class SignUpPage {
        constructor(page) {
        this.page = page;
        
          this.ordersmenu = page.locator('//a[@title="Order"]');

        this.searchBox = page.locator('(//input[@placeholder])[2]');

        this.orderId = page.locator('//a[@target="_self"]');
        this.signUpBtn = page.locator('//button[@id="signup_suspension"]');
        this.vrmField = page.locator('//input[@id="vrm-1"]');
                this.fileInput = page.locator('//input[@type="file"]');
          this.proceedBtn = page.locator('//button[@class="proceed form__button"]');
    }

    async signUp() {
        console.log('Sign Up Started');

        const user = config.SignUpData;
                await this.ordersmenu.click();
        
                await this.searchBox.click();
        
                await this.page.waitForTimeout(2000);
        
                await this.searchBox.fill(user.orderId);
                 await this.page.waitForTimeout(1000);
                await this.page.keyboard.press('Enter');
        
                await this.page.waitForTimeout(2000);
        
                await this.orderId.click();
                
                 await this.page.waitForLoadState('networkidle');

                  await this.signUpBtn.click();

                  await this.page.waitForLoadState('domcontentloaded');

                  console.log('Sign Up page opened');

                 //return this.page;
                await this.vrmField.fill(user.vrm);
                await this.fileInput.setInputFiles(user.receiptFile);

        console.log('Bay Receipt uploaded successfully');
        await this.proceedBtn.click();
        console.log('Signup completed successfully');

                await this.page.waitForTimeout(8000);
    }            
}

module.exports = SignUpPage;