import { APIRequestContext, expect } from '@playwright/test';
import { User } from '../models/types';

export class AutomationExerciseApi {
  constructor(private readonly request: APIRequestContext) {}

  async createUser(user: User): Promise<void> {
    const response = await this.request.post('https://www.automationexercise.com/api/createAccount', {
      form: {
        name: user.name,
        email: user.email,
        password: user.password,
        title: 'Mr',
        birth_date: '1',
        birth_month: 'January',
        birth_year: '1990',
        firstname: 'Auto',
        lastname: 'Tester',
        company: 'QA Team',
        address1: '123 API Street',
        address2: 'Suite 1',
        country: 'United States',
        zipcode: '10001',
        state: 'NY',
        city: 'New York',
        mobile_number: '1234567890',
      },
    });

    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.responseCode).toBe(201);
  }

  async deleteUser(email: string, password: string): Promise<void> {
    const response = await this.request.delete('https://www.automationexercise.com/api/deleteAccount', {
      form: {
        email,
        password,
      },
    });

    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.responseCode).toBe(200);
  }
}
