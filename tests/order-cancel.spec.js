const { test, chromium } = require('@playwright/test');

const BOLoginPage = require('../pages/BOLoginPage');

const OrderCancelPage = require('../pages/OrderCancelPage');

const config = require('../utils/config');

test(' Order Cancel Flow', async () => {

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

    const cancelPage = new OrderCancelPage(page);

    // LOGIN

    await loginPage.navigate(config.BO.url);

    await loginPage.login(

        config.BO.username,

        config.BO.password
    );

    // FLOW

    await cancelPage.OrderCancelFlow(

    
    );
    console.log('Successfully order cancelled  ');
    //await page.pause();
    const orderRef = await cancelPage.getOrderReference();
    console.log('✅  order Reference:', orderRef);
});