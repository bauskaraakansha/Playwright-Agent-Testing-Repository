import type { TestUser } from './users';

export const validBookingUser: TestUser = {
  username: 'testuser',
  password: 'Test@123',
};

export const lockedBookingUser: TestUser = {
  username: 'lockeduser',
  password: 'Test@123',
};

export const unknownBookingUser: TestUser = {
  username: 'unknown_user',
  password: 'Wrong@123',
};

export const invalidPasswordBookingUser: TestUser = {
  username: 'testuser',
  password: 'Wrong@123',
};
