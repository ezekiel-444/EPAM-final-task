const LoginPage = require('../pageobjects/login.page.js'); 
const { expect } = require('chai');

describe('UC-2: Login with username but empty password', () => {
    let loginPage;

    before(() => {
        loginPage = new LoginPage();
    });

    beforeEach(async () => {
        await loginPage.open();
    });

    it('should show error when password is empty', async () => {
        await loginPage.usernameInput.setValue("standard_user");
        await loginPage.passwordInput.clearValue();
        
        await browser.waitUntil( 
            async () => (await loginPage.passwordInput.getValue()) === "", 
            { timeout: 3000 } 
        );
        
        await loginPage.loginButton.click();
        
        await loginPage.errorMessage.waitForDisplayed({ timeout: 5000 });
        
        const errorText = await loginPage.errorMessage.getText();
        expect(errorText).to.equal("Epic sadface: Password is required");
    });
});


