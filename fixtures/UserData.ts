import { test as base } from '@playwright/test';
import { UserBuilder, User } from '../utilities/UserBuilder';


export const test = base.extend<{ user: User }>({
    user: async ({ }, use, testInfo) => {
        const browser = testInfo.project.name;
        const testName = testInfo.title;
        const user: User = testName === 'Registration'
            ? UserBuilder.generateRandomUser(browser)
            : UserBuilder.loadUser(browser);

        await use(user);
    }
});

export const expect = test.expect;  