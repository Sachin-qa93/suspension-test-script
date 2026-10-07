const { test, chromium } = require('@playwright/test');

const BOLoginPage = require('../pages/BOLoginPage');

const OrderRejectPage = require('../pages/OrderRejectPage');

const config = require('../utils/config');

test(' Order reject  Flow', async () => {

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

    const rejectPage = new OrderRejectPage(page);

    // LOGIN

    await loginPage.navigate(config.BO.url);

    await loginPage.login(

        config.BO.username,

        config.BO.password
    );

    // FLOW

    await rejectPage.OrderRejectFlow(

    
    );
    console.log('Successfully order rejected ');
    //await page.pause();
});