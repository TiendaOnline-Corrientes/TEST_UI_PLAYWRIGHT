import { Page, Locator, expect } from '@playwright/test';
export default class BasePage {
    protected readonly page: Page;
    protected readonly base: string;
    
    constructor(page: Page) {
        this.page = page;
        this.base = process.env.BASE_URL ||  'https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC';
    }

    async clickElement(locator: Locator) {
         await locator.waitFor({ state: 'visible', timeout: 10000 }); 
  await expect(locator).toBeEnabled({ timeout: 10000 });    
  await locator.click();                                       
    }

    async fillInput(locator: Locator, text: string) {
        await locator.fill(text);
    }

    async navigateTo(url: string = '/') {
        await this.page.goto(`${this.base}${url}`);
    }

    async getElementText(locator: Locator): Promise<string | null> {
        return await locator.textContent();
   }


}