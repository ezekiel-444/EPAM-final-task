const LoginPage = require('../pageobjects/login.page.js'); 
const { expect } = require('chai');

describe('UC-1: Login with empty credentials', () => {
    let loginPage;

    before(() => {
        loginPage = new LoginPage();
    });

    beforeEach(async () => {
        await loginPage.open();
    });

    it('should show error for empty credentials', async () => {
        await loginPage.clearInputs(); 
        
        await loginPage.loginButton.click();
        
        await loginPage.errorMessage.waitForDisplayed({ timeout: 5000 });
        
        const errorText = await loginPage.errorMessage.getText();
        expect(errorText).to.equal("Epic sadface: Username is required");
    });
});







