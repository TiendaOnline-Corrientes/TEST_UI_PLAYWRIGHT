import BasePage from "./basePage";
import { Page, Locator, expect } from "@playwright/test";
import SignUpPage from "./SignUpPage";
import AccountOverview from "./AccountOverview";
export default class LandingPage extends BasePage {

    private registerLink: Locator;
    private topBanner: Locator;
    private welcomeMessage: Locator;
    private usernameInput: Locator;
    private passwordInput: Locator;
    private logInButton: Locator;


    constructor(page: Page) {
        super(page);
        this.registerLink = page.locator('#loginPanel > p:nth-last-of-type(1) a');
        this.topBanner = page.getByRole('img', { name: 'ParaBank' });
        this.welcomeMessage = page.getByText('Experience the difference');
        this.usernameInput = page.locator('input[name="username"]');
        this.passwordInput = page.locator('input[name="password"]');
        this.logInButton = page.getByRole('button', { name: 'Log In' });

    }

    async open() {
        await this.navigateTo('/');
    }

    async islandingPageDisplayed() {
        await expect(this.topBanner).toBeVisible();
        await expect(this.welcomeMessage).toBeVisible();
        await expect(this.registerLink).toBeVisible();
        await expect(this.usernameInput).toBeEditable();
        await expect(this.passwordInput).toBeEditable();
        await expect(this.logInButton).toBeVisible();
    }

    async enterUserCredentials(username: string, password: string) : Promise<AccountOverview> {
        await this.fillInput(this.usernameInput, username);
        await this.fillInput(this.passwordInput, password);
        await this.clickElement(this.logInButton);
        return new AccountOverview(this.page);
    }

    async clickRegisterLink(): Promise<SignUpPage> {
        await this.clickElement(this.registerLink);
        return new SignUpPage(this.page);
    }

}