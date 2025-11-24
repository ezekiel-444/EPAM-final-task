class LoginPage {
    get usernameInput() { return $("//input[@id='user-name']"); }
    get passwordInput() { return $("//input[@id='password']"); }
    get loginButton()   { return $("//input[@id='login-button']"); }

    get errorContainer() {
        return $("//div[contains(@class, 'error-message-container')]");
    }

    get errorMessage() {
        return this.errorContainer.$("h3");
    }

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

module.exports = LoginPage;


