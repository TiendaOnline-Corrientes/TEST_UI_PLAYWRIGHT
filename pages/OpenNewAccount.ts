import { expect, Locator, Page } from "@playwright/test";
import AccountServicesPanel from "./AccountServicesPanel";
import BasePage from "./basePage";
import { AccountTypes } from "../enums/AccountTypes";

export default class OpenNewAccount extends BasePage {

    public readonly accountServicesPanel: AccountServicesPanel;
    private openNewAccountTitle: Locator;
    private accountTypeLabel: Locator;
    private openNewAccountButton: Locator;
    private accountTypeDropdown: Locator;
    private newAccountIdLabel: Locator;

    constructor(page: Page) {
        super(page);
        this.accountServicesPanel = new AccountServicesPanel(page);
        this.openNewAccountTitle = page.locator('#openAccountResult h1.title');
        this.accountTypeLabel = page.getByText('What type of Account would');
        this.openNewAccountButton = page.locator('form input');
        this.accountTypeDropdown = page.locator('#type');
        this.newAccountIdLabel = page.locator('#newAccountId');
    }

    async isOpenNewAccountPageDisplayed() {
        await this.openNewAccountTitle.isVisible();
        await this.accountTypeLabel.isVisible();
        await this.openNewAccountButton.isVisible();
    }

    async verifyHeaderText(expectedText: string) {
        await expect(this.openNewAccountTitle).toHaveText(expectedText);
    }

  async openNewAccount(accountType: AccountTypes) {
    await this.chooseAccount(accountType);
    await this.clickOpenNewAccountButton();
}

    public async getNewAccountId() : Promise<string | null> {
        return this.newAccountIdLabel.textContent();
    }

    private async chooseAccount(accountType: AccountTypes) {
        await this.accountTypeDropdown.selectOption({ index: accountType });
    }

    private async clickOpenNewAccountButton() {
     await this.page.waitForTimeout(1200); 
    await this.openNewAccountButton.click();
}

    async verifyAccountOpened() {
        await expect(this.newAccountIdLabel).toBeVisible({ timeout: 10000 });
    }

}