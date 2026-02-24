import { User } from '../models/types';

export function buildUser(): User {
  const nonce = `${Date.now()}${Math.floor(Math.random() * 10000)}`;
  return {
    name: `autotest_${nonce}`,
    email: `autotest_${nonce}@mailinator.com`,
    password: `P@ss_${nonce}`,
  };
}
