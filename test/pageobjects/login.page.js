class LoginPage {
    // LOCATORS (XPath as required)
    get usernameInput() { return $("//input[@id='user-name']"); }
    get passwordInput() { return $("//input[@id='password']"); }
    get loginButton()   { return $("//input[@id='login-button']"); }
    get errorMessage()  { return $("//h3[@data-test='error']"); }

    async open() {
        await browser.url("https://www.saucedemo.com/");
    }

    async login(username, password) {
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.loginButton.click();
    }

    async clearInputs() {
        await this.usernameInput.clearValue();
        await this.passwordInput.clearValue();
    }
}

module.exports = new LoginPage();
