const { test, chromium } = require('@playwright/test');

const BOLoginPage = require('../pages/BOLoginPage');
const config = require('../utils/config');

const RefundProcessPage  = require('../pages/RefundProcessPage');




test(' Refund Flow', async () => {

    test.setTimeout(0);

    const browser = await chromium.launch({

        channel: 'chrome',

        headless: false,

        args: ['--start-maximized']
    });

    const context = await browser.newContext({

        viewport: null
    });

    const page = await context.newPage();

    // PAGE OBJECTS

    const loginPage = new BOLoginPage(page);

    const refundPage = new RefundProcessPage(page);

    // LOGIN

    await loginPage.navigate(config.BO.url);

    await loginPage.login(

        config.BO.username,

        config.BO.password
    );

    // FLOW

    await refundPage.RefundFlow(

    
    );
    console.log('Refund successfully processed ');
    //await page.pause();
});