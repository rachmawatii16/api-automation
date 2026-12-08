const assert = require('node:assert/strict');
const { Given, When, Then } = require('@cucumber/cucumber');

const DEFAULT_API_BASE_URL = 'https://api.restful-api.dev';

Given('the API base url is configured', function () {
  this.apiBaseUrl = process.env.API_BASE_URL || DEFAULT_API_BASE_URL;
});

Given('I have the following request body:', function (requestBody) {
  this.requestBody = JSON.parse(requestBody);
});

Given('I have created a new object', async function () {
  const initialObject = {
    name: 'Object created for update test',
    data: {
      color: 'Blue',
      price: 999,
    },
  };

  await sendRequest(this, 'POST', '/objects', initialObject);
  assert.equal(this.response.status, 200, 'Could not create an object for the update test');
  assert.ok(
    typeof this.responseBody?.id === 'string' && this.responseBody.id.trim().length > 0,
    'Expected the created object to have a generated ID'
  );
  this.createdObjectId = this.responseBody.id;
  this.originalObjectData = initialObject.data;
});

When('I send a {string} request to {string}', async function (method, path) {
  await sendRequest(this, method, path, this.requestBody);
});

When('I send a {string} request to the created object', async function (method) {
  assert.ok(this.createdObjectId, 'Create an object before sending a request to it');
  await sendRequest(
    this,
    method,
    `/objects/${encodeURIComponent(this.createdObjectId)}`,
    this.requestBody
  );
});

Then('the response status should be {int}', function (status) {
  assert.equal(this.response.status, status);
});

Then('the response body should contain a generated object ID', function () {
  assert.ok(
    typeof this.responseBody?.id === 'string' && this.responseBody.id.trim().length > 0,
    'Expected response body to contain a non-empty generated object ID'
  );
});

Then('the response data should match the request data', function () {
  assert.deepStrictEqual(this.responseBody.data, this.requestBody.data);
});

Then('the response body should contain a valid creation timestamp', function () {
  const createdAt = this.responseBody?.createdAt;
  assert.ok(
    isValidTimestamp(createdAt),
    'Expected response body to contain a valid creation timestamp'
  );
});

Then('the response object ID should remain unchanged', function () {
  assert.equal(this.responseBody?.id, this.createdObjectId);
});

Then('the response should contain a successful deletion message', function () {
  const message = this.responseBody?.message;
  assert.ok(
    typeof message === 'string' &&
      message.includes(this.createdObjectId) &&
      /deleted/i.test(message),
    `Expected a successful deletion message for object ${this.createdObjectId}`
  );
});

Then('the original object data should remain unchanged', function () {
  assert.deepStrictEqual(this.responseBody?.data, this.originalObjectData);
});

Then('the response body should contain a valid update timestamp', function () {
  assert.ok(
    isValidTimestamp(this.responseBody?.updatedAt),
    'Expected response body to contain a valid update timestamp'
  );
});

async function sendRequest(world, method, path, requestBody) {
  const url = new URL(path, `${world.apiBaseUrl.replace(/\/+$/, '')}/`);
  const options = { method };

  if (requestBody !== undefined) {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(requestBody);
  }

  world.response = await fetch(url, options);
  world.responseBody = await world.response.json();
}

function isValidTimestamp(value) {
  return (
    Number.isInteger(value) &&
    Number.isFinite(value) &&
    Number.isFinite(new Date(value).getTime())
  );
}
