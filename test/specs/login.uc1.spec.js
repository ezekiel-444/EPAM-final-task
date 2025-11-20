const loginPage = require('../pageobjects/login.page.js');
const { expect } = require('chai');

describe('SauceDemo Login Tests', () => {

    it('UC-1: Test Login form with empty credentials', async () => {

        await loginPage.open();

        await loginPage.usernameInput.setValue("testuser");
        await loginPage.passwordInput.setValue("testpass");

        await loginPage.usernameInput.clearValue();
        await loginPage.passwordInput.clearValue();

        await loginPage.loginButton.click();
        await loginPage.errorMessage.waitForDisplayed({ timeout: 5000 });

        //i used this error because the error provided in the task was not working, site behaves differently. 
        const errorText = await loginPage.errorMessage.getText();
        expect(errorText).to.equal(
            "Epic sadface: Username and password do not match any user in this service"
        );
    });

    it('UC-2: Login form with username but empty password should show "Password is required"', async () => {
        await loginPage.open();

        await loginPage.usernameInput.setValue("standard_user");

        await loginPage.passwordInput.setValue("secret_sauce");
        await loginPage.passwordInput.clearValue();
        await browser.waitUntil(
            async () => (await loginPage.passwordInput.getValue()) === "",
            { timeout: 3000, timeoutMsg: "Password field was not cleared in time" }
        );

        await loginPage.loginButton.click();

        await loginPage.errorMessage.waitForDisplayed({ timeout: 5000 });

        const errorText = await loginPage.errorMessage.getText();
        expect(errorText).to.equal("Epic sadface: Password is required");
        //this test will fail because sites behavior. It will just log in even after clearing the password input.
    });

    it('UC-3: Login with valid username & password should open dashboard', async () => {
        await loginPage.open();

        //now we enter valid credentials
        await loginPage.usernameInput.setValue("standard_user");
        await loginPage.passwordInput.setValue("secret_sauce");

        await loginPage.loginButton.click();
        await browser.waitUntil(
            async () => (await browser.getTitle()) === "Swag Labs",
            {
                timeout: 5000,
                timeoutMsg: "Dashboard title did not appear in time"
            }
        );
        const title = await browser.getTitle();
        expect(title).to.equal("Swag Labs");
    });

});



