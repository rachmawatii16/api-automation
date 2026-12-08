const assert = require('node:assert/strict');
const { Then } = require('@cucumber/cucumber');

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
