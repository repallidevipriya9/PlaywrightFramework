import { loginlocators } from "../locators/loginlocators";
import { Page } from "@playwright/test";

export class LoginPage {
    constructor(private page: Page) {}

    async login(email: string, password: string) {
        await this.page.click(loginlocators.signinaccountlists);
        await this.page.fill(loginlocators.emailInput, email);
        await this.page.click(loginlocators.continueButton);
        await this.page.fill(loginlocators.passwordInput, password);
        await this.page.click(loginlocators.signInButton);
    }
}