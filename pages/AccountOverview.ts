import BasePage from "./basePage";
import { Page, Locator, expect } from "@playwright/test";
import AccountServicesPanel from "./AccountServicesPanel";
import { AccountTypes } from "../enums/AccountTypes";
export default class AccountOverview extends BasePage {
    private accountsTable: Locator;
    private accountTitle: Locator;
    private accountIdGenerated: Locator;
    private accountIdType: Locator;
    public readonly accountServicesPanel: AccountServicesPanel;

    constructor(page: Page) {
        super(page);
        this.accountsTable = page.locator('#accountTable');
        this.accountTitle = page.locator('#showOverview h1');
        this.accountIdGenerated = page.locator('table #accountId');
        this.accountIdType = page.locator('table #accountType');
        this.accountServicesPanel = new AccountServicesPanel(page);
    }

    async isAccountOverviewPageDisplayed() {
        await expect(this.accountTitle).toBeVisible();
        await expect(this.accountsTable).toBeVisible({ timeout: 10000 });
    }

    async isValidAccountGeneratedPreviously(accountId: string | null) {
        const rows = this.accountsTable.locator('tbody tr');
        const lastRow = rows.nth(-2);
        const accountIdValueFromPage = await lastRow.locator('td:nth-child(1)').textContent();
        await expect(accountIdValueFromPage).toBe(accountId);
    }

    async clickLastAccountId() {
        const rows = this.accountsTable.locator('tbody tr');
        const lastRow = rows.nth(-2);
        const accountIdCell = lastRow.locator('td:nth-child(1) a');
        await accountIdCell.click();
    }

    async getAccountAmountFromAccountTable(): Promise<number> {
        const actualValueAmount: string | null = await this.accountsTable.locator('tbody tr:nth-last-child(2) td:nth-child(2)').textContent();
        if (!actualValueAmount) throw new Error('Amount value is null or undefined');
        return parseFloat(actualValueAmount);
    }

    async isAccountUpdated(previousBalance: number | null, newAmount: number) {
        const currentBalanceText = await this.getAccountAmountFromAccountTable();
        if (previousBalance === null) throw new Error('Previous balance is null or undefined');
        const newAmountNumber = newAmount + previousBalance;
        expect(currentBalanceText).toBe(newAmountNumber);
    }

    async validateAccountExists(accountId: string | null) {
        await expect(this.accountIdGenerated).toBeVisible({ timeout: 10000 });
    }

    async validateAccountType(accountType: AccountTypes) {
        await expect(this.accountIdType).toHaveText(AccountTypes[accountType]);
    }

    async getTotalAmountFromAccountTable(): Promise<number> {
        const actualValueAmount: string | null = await this.accountsTable.locator('tbody tr').last().locator('td:nth-child(2) b').textContent();
        if (!actualValueAmount) throw new Error('Amount value is null or undefined');
        return parseFloat(actualValueAmount.replace('$', '').trim());
    }

    async isAccountBalanceUpdated(previousBalance: number, newAmount: number ) {
        const currentBalanceText = await this.getTotalAmountFromAccountTable();
        if (newAmount === null) throw new Error('New amount is null or undefined');
        const newAmountNumber = newAmount + previousBalance ;
        expect(currentBalanceText).toBe(newAmountNumber  );
    }
}