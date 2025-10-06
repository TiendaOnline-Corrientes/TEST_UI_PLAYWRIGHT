import { faker } from '@faker-js/faker';
import * as fs from 'fs';
import * as path from 'path';


export interface User {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    phone: string;
    ssn: string;
    username: string;
    password: string;
}


export class UserBuilder {

    private static getUserFile(browserName: string) {
        const dir = path.resolve(__dirname, '../user_data');
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        return path.join(dir, `user_${browserName}.json`);
    }

    static generateRandomUser(browserName: string): User {
        const user: User = {
            firstName: faker.person.firstName(),
            lastName: faker.person.lastName(),
            address: faker.location.streetAddress(),
            city: faker.location.city(),
            state: faker.location.state(),
            zipCode: faker.location.zipCode(),
            phone: faker.phone.number(),
            ssn: faker.string.numeric(9),
            username: faker.internet.username(),
            password: faker.internet.password()
        };

        const userFile = this.getUserFile(browserName);
        fs.writeFileSync(userFile, JSON.stringify(user, null, 2), 'utf-8');
        return user;
    }
    static loadUser(browserName: string): User {
        const userFile = this.getUserFile(browserName);

        if (!fs.existsSync(userFile)) {
            return this.generateRandomUser(browserName);
        }

        return JSON.parse(fs.readFileSync(userFile, 'utf-8'));
    }
}