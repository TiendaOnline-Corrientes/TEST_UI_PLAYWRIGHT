import { Page, Locator, expect } from '@playwright/test';
import BasePage from './basePage';
import AccountServicesPanel from './AccountServicesPanel';
export default class TransferFunds extends BasePage {

    public readonly accountServicesPanel: AccountServicesPanel;
    private fromAccountDropdown: Locator;
    private headerTitle: Locator;
    private fromAccountDropdownFirstOption: Locator;
    private toAccountDropdown: Locator;
    private amountInput: Locator;
    private transferButton: Locator;
    private successTitleLabel: Locator;
    private successMessageLabel: Locator;

    constructor(page: Page) {
        super(page);
        this.accountServicesPanel = new AccountServicesPanel(page);
        this.fromAccountDropdown = page.locator('#fromAccountId');
        this.fromAccountDropdownFirstOption = this.fromAccountDropdown.locator('option').first();
        this.headerTitle = page.locator('#transfer_funds h1.title');
        this.fromAccountDropdown = page.locator('#fromAccountId');
        this.toAccountDropdown = page.locator('#toAccountId');
        this.amountInput = page.locator('#amount');
        this.transferButton = page.locator('input[value="Transfer"]');
        this.successTitleLabel = page.locator('#showResult h1');
        this.successMessageLabel = page.locator('#showResult p:nth-of-type(1)');
    }

    async isTransferFundsPageDisplayed() {
        await this.headerTitle.isVisible();
        await this.fromAccountDropdown.isVisible();
        await this.toAccountDropdown.isVisible();
        await this.amountInput.isVisible();
        await this.transferButton.isVisible();
    }

    async getFirstFromAccountId() : Promise<string | null> {
        return this.fromAccountDropdownFirstOption.textContent();
    }

    async makeTransfer(toAccountId: string | null, amount: string) {
        await this.fillTransferFundsForm(toAccountId, amount);
        await this.submitTransferFunds();

    }

    async isTransferSuccessTitleDisplayed() {
        await expect(this.successTitleLabel).toHaveText('Transfer Complete!');
    }

    async isTransferSuccessMessageDisplayed(fromAccountDropdown: string | null, toAccountDropdown: string | null, amount: string) {
        const expectedMessage = `$${amount}.00  has been transferred from account #${fromAccountDropdown} to account #${toAccountDropdown}.`;  
        await expect(this.successMessageLabel).toHaveText(expectedMessage);
    }

    private async fillTransferFundsForm(toAccountId: string | null, amount: string) {
        if (toAccountId !== null) await this.toAccountDropdown.selectOption({ label: toAccountId });
        await this.fillInput(this.amountInput, amount);
    }

    private async submitTransferFunds() {
        await this.clickElement(this.transferButton);
    }

}