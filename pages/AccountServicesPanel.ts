import { Page, Locator } from '@playwright/test';
import { AccountServicesEnum } from '../enums/AccountServicesEnum';
import SignUpPage from './SignUpPage';
import UpdateProfile from './UpdateProfile';
import LandingPage from './landingPage';
import OpenNewAccount from './OpenNewaccount';
import AccountOverview from './AccountOverview';
import TransferFunds from './TransferFunds';
export default class AccountServicesPanel {

    readonly page: Page;
    readonly menuItems: Locator;

    constructor(page: Page) {
        this.page = page;
        this.menuItems = page.locator('#leftPanel ul li a');
    }


    async click(menu: AccountServicesEnum): Promise<UpdateProfile | SignUpPage  | LandingPage |  OpenNewAccount  | AccountOverview  |  TransferFunds  > {
        await this.menuItems.nth(menu).click();
        return this.getPage(menu);
    }

    private getPage(menu: AccountServicesEnum): UpdateProfile | SignUpPage  | LandingPage | OpenNewAccount  | AccountOverview |  TransferFunds {
        switch (menu) {
            case AccountServicesEnum.UPDATE_CONTACT_INFO:
                return new UpdateProfile(this.page);
            case AccountServicesEnum.LOGOUT:
                return new LandingPage(this.page);
            case AccountServicesEnum.OPEN_NEW_ACCOUNT:
                return new OpenNewAccount(this.page); 
            case AccountServicesEnum.ACCOUNTS_OVERVIEW:     
                return new AccountOverview(this.page);   
            case AccountServicesEnum.TRANSFER_FUNDS:
                return new TransferFunds(this.page);
            default:
                throw new Error('Page not found');
        }
    }
}