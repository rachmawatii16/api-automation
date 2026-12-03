const assert = require('node:assert/strict');
const { Given, When, Then } = require('@cucumber/cucumber');

const DEFAULT_API_BASE_URL = 'https://api.restful-api.dev';

Given('the API base url is configured', function () {
  this.apiBaseUrl = process.env.API_BASE_URL || DEFAULT_API_BASE_URL;
});

When('I send a {string} request to {string}', async function (method, path) {
  const url = new URL(path, `${this.apiBaseUrl.replace(/\/+$/, '')}/`);
  this.response = await fetch(url, { method });
  this.responseBody = await this.response.json();
});

Then('the response status should be {int}', function (status) {
  assert.equal(this.response.status, status);
});

Then(
  'the response body should contain {string} with value {string}',
  function (propertyPath, expectedValue) {
    const values = valuesAtPath(this.responseBody, propertyPath.split('.'));
    assert.ok(
      values.some((value) => value === expectedValue),
      `Expected response body to contain ${propertyPath} with value ${JSON.stringify(expectedValue)}`
    );
  }
);

function valuesAtPath(value, pathSegments) {
  if (pathSegments.length === 0) {
    return [value];
  }

  if (Array.isArray(value)) {
    return value.flatMap((item) => valuesAtPath(item, pathSegments));
  }

  const [segment, ...remainingSegments] = pathSegments;
  if (value === null || typeof value !== 'object' || !(segment in value)) {
    return [];
  }

  return valuesAtPath(value[segment], remainingSegments);
}
