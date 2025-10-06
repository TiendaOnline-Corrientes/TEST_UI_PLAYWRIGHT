import { Locator, Page, expect } from "@playwright/test";
import BasePage from "./basePage";
import AccountServicesPanel from "./AccountServicesPanel";

export default class UpdateProfile extends BasePage {  
    private customerAddessStreet: Locator;
    private successMessageLabel: Locator;
    private firstNameInput: Locator;        
    private lastNameInput: Locator
    private addressInput: Locator;
    private cityInput: Locator;
    private stateInput: Locator;
    private zipCodeInput: Locator;
    private phoneNumberInput: Locator;
    public readonly accountServicesPanel: AccountServicesPanel;
    
    constructor(page: Page) {
        super(page);
        this.accountServicesPanel = new AccountServicesPanel(page);
        this.customerAddessStreet = page.locator('[id="customer.address.street"]');
        this.successMessageLabel = page.locator('text=Your updated address and');
        this.firstNameInput = page.locator('#customer\\.firstName');
        this.lastNameInput = page.locator('#customer\\.lastName');
        this.addressInput = page.locator('#customer\\.address\\.street');
        this.cityInput = page.locator('#customer\\.address\\.city');
        this.stateInput = page.locator('#customer\\.address\\.state');
        this.zipCodeInput = page.locator('#customer\\.address\\.zipCode');
        this.phoneNumberInput = page.locator('#customer\\.phoneNumber');
    }
    
    async isValidateUpdateProfileInfo(firstName: string, lastName: string, address: string, city: string, state: string, zipCode: string, phoneNumber: string) {
        await expect(this.firstNameInput).toHaveValue(firstName);
        await expect(this.lastNameInput).toHaveValue(lastName);
        await expect(this.addressInput).toHaveValue(address);
        await expect(this.cityInput).toHaveValue(city);
        await expect(this.stateInput).toHaveValue(state);
        await expect(this.zipCodeInput).toHaveValue(zipCode);
        await expect(this.phoneNumberInput).toHaveValue(phoneNumber);
        
    }

    async updateProfileAddress(address: string) {
        await this.fillInput(this.customerAddessStreet, address);
        await this.page.getByRole('button', { name: 'Update Profile' }).click();
        await expect(this.successMessageLabel).toBeVisible();
    }
}