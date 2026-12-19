const User = require('../src/User');

describe('User Class', () => {
  let user;

  beforeEach(() => {
    user = new User('Fiya', 'fiya@example.com');
  });

  test('should create a user with name and email', () => {
    expect(user.name).toBe('Fiya');
    expect(user.email).toBe('fiya@example.com');
  });

  test('should return user name', () => {
    expect(user.getName()).toBe('Fiya');
  });

  test('should return user email', () => {
    expect(user.getEmail()).toBe('fiya@example.com');
  });

  test('should update user name', () => {
    user.setName('Alya');
    expect(user.getName()).toBe('Alya');
  });

  test('should update user email', () => {
    user.setEmail('alya@example.com');
    expect(user.getEmail()).toBe('alya@example.com');
  });

  test('should allow empty name', () => {
    user.setName('');
    expect(user.getName()).toBe('');
  });

  test('should allow empty email', () => {
    user.setEmail('');
    expect(user.getEmail()).toBe('');
  });

  test('should store name as a string', () => {
    expect(typeof user.getName()).toBe('string');
  });

  test('should store email as a string', () => {
    expect(typeof user.getEmail()).toBe('string');
  });
});
