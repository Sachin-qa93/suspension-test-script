const { test, chromium } = require('@playwright/test');

const BOLoginPage = require('../pages/BOLoginPage');

const RejectAmendmentPage = require('../pages/RejectAmendmentPage');

const config = require('../utils/config');

test(' Amendment reject Flow', async () => {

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

    const rejectPage = new RejectAmendmentPage(page);

    // LOGIN

    await loginPage.navigate(config.BO.url);

    await loginPage.login(

        config.BO.username,

        config.BO.password
    );

    // FLOW

    await rejectPage.rejectAmendmentFlow(

    
    );
   console.log(' Amendment request is Successfully Rejected');
    

    const orderRef = await rejectPage.getOrderReference();
    console.log('✅  order Reference:', orderRef);
   
   //await page.pause();
});