import { Page, Locator, expect } from '@playwright/test';
import BasePage from './basePage';
import AccountServicesPanel from './AccountServicesPanel';

export default class SignUpPage extends BasePage {

    public readonly accountServicesPanel: AccountServicesPanel;
    private firstNameInput: Locator;
    private lastNameInput: Locator
    private addressInput: Locator;
    private cityInput: Locator
    private stateInput: Locator;
    private zipCodeInput: Locator;
    private phoneNumberInput: Locator;
    private ssnInput: Locator;
    private usernameInput: Locator;
    private passwordInput: Locator;
    private passwordConfirmInput: Locator;
    private loginButton: Locator;
    private successfullCreationMessage:Locator;



    constructor(page: Page) {
        super(page);
        this.firstNameInput = page.locator('#customer\\.firstName');
        this.lastNameInput = page.locator('#customer\\.lastName');
        this.addressInput = page.locator('#customer\\.address\\.street');
        this.cityInput = page.locator('#customer\\.address\\.city');
        this.stateInput = page.locator('#customer\\.address\\.state');
        this.zipCodeInput = page.locator('#customer\\.address\\.zipCode');
        this.phoneNumberInput = page.locator('#customer\\.phoneNumber');
        this.ssnInput = page.locator('#customer\\.ssn');
        this.usernameInput = page.locator('#customer\\.username');
        this.passwordInput = page.locator('#customer\\.password');
        this.loginButton = page.locator('tr input[type="submit"]');
        this.passwordConfirmInput = page.locator('#repeatedPassword');
        this.successfullCreationMessage= page.getByText('Your account was created');
        this.accountServicesPanel = new AccountServicesPanel(page);
    }

    async fillSignUpForm(firstName: string, lastName: string, address: string, city: string, state: string, zipCode: string, phoneNumber: string, ssn: string, username: string, password: string, passwordConfirm: string) {
        await this.fillInput(this.firstNameInput, firstName);
        await this.fillInput(this.lastNameInput, lastName);
        await this.fillInput(this.addressInput, address);
        await this.fillInput(this.cityInput, city);
        await this.fillInput(this.stateInput, state);
        await this.fillInput(this.zipCodeInput, zipCode);
        await this.fillInput(this.phoneNumberInput, phoneNumber);
        await this.fillInput(this.ssnInput, ssn);
        await this.fillInput(this.usernameInput, username);
        await this.fillInput(this.passwordInput, password);
        await this.fillInput(this.passwordConfirmInput, password);
    }

    async submitForm() {
        await this.clickElement(this.loginButton);
    }
}