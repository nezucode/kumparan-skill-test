import {Page, Locator} from '@playwright/test'

export class LoginPage {

    page: Page
    emailInput: Locator
    passwordInput: Locator
    loginButton: Locator
    errorMessage: Locator
    
    constructor(page: Page){
        this.page = page
        this.emailInput = page.locator('#email')
        this.passwordInput= page.locator('#password')
        this.loginButton = page.locator('#loginButton')
        this.errorMessage = page.locator('#error-message')
    }

    async goto() {
        await this.page.goto('http://localhost:4200/login');
    }

    async login(email: string, password: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

}