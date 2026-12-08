const assert = require('node:assert/strict');
const { When, Then } = require('@cucumber/cucumber');

const API_BASE_URL = 'https://fake-json-api.mock.beeceptor.com';

When('user sends a GET request to {string}', async function (path) {
  const url = new URL(path, `${API_BASE_URL}/`);
  this.response = await fetch(url);
  this.responseBody = await this.response.json();
});

Then('the response status code should be {int}', function (statusCode) {
  assert.equal(this.response.status, statusCode);
});

Then('the response body should be an array', function () {
  assert.ok(Array.isArray(this.responseBody), 'Expected response body to be an array');
});

Then('the user list should not be empty', function () {
  assert.ok(this.responseBody.length > 0, 'Expected user list to contain at least one user');
});

Then('each user should match the expected user schema', function () {
  const expectedTypes = {
    id: 'integer',
    name: 'string',
    company: 'string',
    username: 'string',
    email: 'string',
    address: 'string',
    zip: 'string',
    state: 'string',
    country: 'string',
    phone: 'string',
    photo: 'string',
  };

  assert.ok(Array.isArray(this.responseBody), 'Expected response body to be an array');
  assert.ok(this.responseBody.length > 0, 'Expected user list to contain at least one user');

  this.responseBody.forEach((user, index) => {
    assert.ok(
      user !== null && typeof user === 'object' && !Array.isArray(user),
      `Expected user at index ${index} to be an object`
    );

    Object.entries(expectedTypes).forEach(([field, expectedType]) => {
      assert.ok(
        Object.hasOwn(user, field),
        `Expected user at index ${index} to contain "${field}"`
      );

      const value = user[field];
      const hasExpectedType =
        expectedType === 'integer'
          ? Number.isInteger(value)
          : typeof value === expectedType;

      assert.ok(
        hasExpectedType,
        `Expected user at index ${index} field "${field}" to be ${expectedType}`
      );
    });
  });

});

Then('each user should have a valid email format', function () {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  assert.ok(Array.isArray(this.responseBody), 'Expected response body to be an array');
  assert.ok(this.responseBody.length > 0, 'Expected user list to contain at least one user');

  this.responseBody.forEach((user, index) => {
    assert.ok(
      user !== null && typeof user === 'object' && !Array.isArray(user),
      `Expected user at index ${index} to be an object`
    );
    assert.ok(
      typeof user.email === 'string' && emailPattern.test(user.email),
      `Expected user at index ${index} to have a valid email address`
    );
  });
});
