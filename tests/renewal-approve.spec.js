const { test, chromium } = require('@playwright/test');

const BOLoginPage = require('../pages/BOLoginPage');

const ApproveRenewalPage = require('../pages/ApproveRenewalPage');

const config = require('../utils/config');

test(' Approve Flow', async () => {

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

    const approvePage = new ApproveRenewalPage(page);

    // LOGIN

    await loginPage.navigate(config.BO.url);

    await loginPage.login(

        config.BO.username,

        config.BO.password
    );

    // FLOW

    await approvePage.ApproveRenewalFlow(

    
    );
    console.log(' Renewal request is Successfully Approved');
    //await page.pause();

    const orderRef = await approvePage.getOrderReference();
    console.log('✅  order Reference:', orderRef);
});