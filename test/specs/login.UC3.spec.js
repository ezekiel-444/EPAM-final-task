const LoginPage = require('../pageobjects/login.page.js');
const { expect } = require('chai');

describe('UC-3: Login with valid credentials', () => {
    let loginPage;

    before(() => {
        loginPage = new LoginPage();
    });

    beforeEach(async () => {
        await loginPage.open();
    });

    it('should open dashboard for valid credentials', async () => {
        await loginPage.login("standard_user", "secret_sauce");
        await browser.waitUntil(
            async () => (await browser.getTitle()) === "Swag Labs",
            { timeout: 5000 }
        );
        const title = await browser.getTitle();
        expect(title).to.equal("Swag Labs");
    });
});



