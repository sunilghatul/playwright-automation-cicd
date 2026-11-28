import { faker } from '@faker-js/faker';

/** Shape of a customer on the OpenCart registration form. */
export type RegisterUser = {
  firstName: string;
  lastName: string;
  email: string;
  telephone: string;
  password: string;
};

/** A row in data/register.csv and data/register.json. Email is generated per run, so it is not stored. */
export type RegisterDataRow = {
  firstName: string;
  lastName: string;
  telephoneNo: string;
  password: string;
  subscribeNewsletter: string;
};

/** A row in data/login.json. */
export type LoginCredentials = {
  email: string;
  password: string;
};

/** Turns a data-file row into a form-ready user with a fresh email. */
export function toRegisterUser(row: RegisterDataRow): RegisterUser {
  return {
    firstName: row.firstName,
    lastName: row.lastName,
    email: uniqueEmail(row.firstName.toLowerCase()),
    telephone: row.telephoneNo,
    password: row.password,
  };
}

/** "Yes"/"yes"/"YES" → true; anything else → false. */
export function isYes(value: string): boolean {
  return value.trim().toLowerCase() === 'yes';
}

/** An email that has never been registered, so registration tests can run repeatedly. */
export function uniqueEmail(prefix: string = 'auto'): string {
  const random = Math.random().toString(36).substring(2, 8);
  return `${prefix}_${Date.now()}_${random}@example.com`;
}

/** A valid, never-registered user built with Faker. Override any field for negative cases. */
export function generateUser(overrides: Partial<RegisterUser> = {}): RegisterUser {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: uniqueEmail(),
    telephone: faker.string.numeric(10),
    password: `Pw@${faker.string.alphanumeric(8)}`,
    ...overrides,
  };
}
