import { test } from '../fixtures/UserData';
import LandingPage from '../pages/landingPage';
import UpdateProfile from '../pages/UpdateProfile';
import { AccountServicesEnum } from '../enums/AccountServicesEnum';
import { faker } from '@faker-js/faker';
import AccountOverview from '../pages/AccountOverview';
import OpenNewAccount from '../pages/OpenNewaccount';
import { AccountTypes } from '../enums/AccountTypes';
import TransferFunds from '../pages/TransferFunds';
test('Registration', async ({ page, user }) => {
    const landingPage: LandingPage = new LandingPage(page);
    await landingPage.open();
    await landingPage.islandingPageDisplayed();
    const signUpPage = await landingPage.clickRegisterLink();
    await signUpPage.fillSignUpForm(
        user.firstName,
        user.lastName,
        user.address,
        user.city,
        user.state,
        user.zipCode,
        user.phone,
        user.ssn,
        user.username,
        user.password,
        user.password
    );
    await signUpPage.submitForm();
    const updateProfile: UpdateProfile = await signUpPage.accountServicesPanel.click(AccountServicesEnum.UPDATE_CONTACT_INFO) as UpdateProfile;
    await updateProfile.isValidateUpdateProfileInfo(
        user.firstName,
        user.lastName,
        user.address,
        user.city,
        user.state,
        user.zipCode,
        user.phone
    );
    await updateProfile.updateProfileAddress(faker.location.streetAddress());
    const landingPageUpdate: LandingPage = await updateProfile.accountServicesPanel.click(AccountServicesEnum.LOGOUT) as LandingPage;
    await landingPageUpdate.islandingPageDisplayed();
});


test('Open account, create transfer funds and validate', async ({ page, user }) => {
    const landingPage: LandingPage = new LandingPage(page);
    await landingPage.open();
    await landingPage.islandingPageDisplayed();
    const accountOverview: AccountOverview = await landingPage.enterUserCredentials(user.username, user.password);
    await accountOverview.isAccountOverviewPageDisplayed();
    const openNewAccount: OpenNewAccount = await accountOverview.accountServicesPanel.click(AccountServicesEnum.OPEN_NEW_ACCOUNT) as OpenNewAccount;
    await openNewAccount.openNewAccount(AccountTypes.SAVINGS);
    await openNewAccount.verifyHeaderText('Account Opened!');
    await openNewAccount.verifyAccountOpened();
    const accountNewNumber = await openNewAccount.getNewAccountId();
    const accountOverviewAfterOpen: AccountOverview = await openNewAccount.accountServicesPanel.click(AccountServicesEnum.ACCOUNTS_OVERVIEW) as AccountOverview;
    await accountOverviewAfterOpen.isAccountOverviewPageDisplayed();
    await accountOverviewAfterOpen.isValidAccountGeneratedPreviously(accountNewNumber);
    const previousBalance = await accountOverviewAfterOpen.getAccountAmountFromAccountTable();
    await accountOverviewAfterOpen.clickLastAccountId();
    await accountOverviewAfterOpen.validateAccountType(AccountTypes.SAVINGS);
    await accountOverviewAfterOpen.validateAccountExists(accountNewNumber);
    const transferFunds: TransferFunds = await accountOverviewAfterOpen.accountServicesPanel.click(AccountServicesEnum.TRANSFER_FUNDS) as TransferFunds;
    const fromAccountIdValue = await transferFunds.getFirstFromAccountId();
    await transferFunds.makeTransfer(accountNewNumber, '10');
    await transferFunds.isTransferSuccessTitleDisplayed();
    await transferFunds.isTransferSuccessMessageDisplayed(fromAccountIdValue, accountNewNumber, '10');
    const newTransferFunds: TransferFunds = await transferFunds.accountServicesPanel.click(AccountServicesEnum.TRANSFER_FUNDS) as TransferFunds;
    const fromAccountIdValueSecond = await newTransferFunds.getFirstFromAccountId();
    await newTransferFunds.makeTransfer(accountNewNumber, '25');
    await newTransferFunds.isTransferSuccessTitleDisplayed();
    await newTransferFunds.isTransferSuccessMessageDisplayed(fromAccountIdValueSecond, accountNewNumber, '25');
    const accountOverviewFinal: AccountOverview = await transferFunds.accountServicesPanel.click(AccountServicesEnum.ACCOUNTS_OVERVIEW) as AccountOverview;
    await accountOverviewFinal.isAccountOverviewPageDisplayed();
    await accountOverviewFinal.isAccountUpdated(previousBalance, 35);
    
});
