const { test, chromium } = require('@playwright/test');

const BOLoginPage = require('../pages/BOLoginPage');

const PrintInvoicePage = require('../pages/PrintInvoicePage');

const config = require('../utils/config');

test(' Print Invoice  Flow', async () => {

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

    const PrintPage = new PrintInvoicePage(page);

    // LOGIN

    await loginPage.navigate(config.BO.url);

    await loginPage.login(

        config.BO.username,

        config.BO.password
    );

    // FLOW

    await PrintPage.printInvoiceFlow(

    
    );
    console.log('Successfully Order print  ');
    //await page.pause();
});