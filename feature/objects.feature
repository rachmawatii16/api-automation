@objects
Feature: Objects API

  Scenario: get all objects
    Given the API base url is configured
    When I send a "GET" request to "/objects"
    Then the response status should be 200

  Scenario: get all objects-401
    Given the API base url is configured
    When I send a "GET" request to "/objectsz"
    Then the response status should be 401
    And  the response body should contain "message" with value "Unauthorized path"

  Scenario: get one object
    Given the API base url is configured
    When I send a "GET" request to "/objects/1"
    Then the response status should be 200
    And  the response body should contain "name" with value "Google Pixel 6 Pro"

  Scenario: get one objects-404
    Given the API base url is configured
    When I send a "GET" request to "/objects/1000"
    Then the response status should be 404
    And  the response body should contain "error" with value "Object with id=1000 was not found."

  Scenario: Successfully create a new object
    Given the API base url is configured
    And I have the following request body:
      """
      {
        "name": "HUAWEI Pura 90s Pro",
        "data": {
          "color": "Orange Soda",
          "price": 999
        }
      }
      """
    When I send a "POST" request to "/objects"
    Then the response status should be 200
    And the response body should contain "name" with value "HUAWEI Pura 90s Pro"
    And the response body should contain a generated object ID
    And the response data should match the request data
    And the response body should contain a valid creation timestamp

  Scenario: Create an object without a request body
    Given the API base url is configured
    When I send a "POST" request to "/objects"
    Then the response status should be 400
    And  the response body should contain "error" with value "Request body is missing"

  Scenario: Successfully update an existing object
    Given the API base url is configured
    And I have created a new object
    And I have the following request body:
      """
      {
        "name": "HUAWEI Pura 90s Pro Updated",
        "data": {
          "color": "Guava Soda",
          "price": 899
        }
      }
      """
    When I send a "PUT" request to the created object
    Then the response status should be 200
    And the response body should contain "name" with value "HUAWEI Pura 90s Pro Updated"
    And the response object ID should remain unchanged
    And the response data should match the request data
    And the response body should contain a valid update timestamp

  Scenario: Update a non-existent object
    Given the API base url is configured
    And I have the following request body:
      """
      {
        "name": "HUAWEI Pura 90s Pro Updated",
        "data": {
          "color": "Guava Soda",
          "price": 899
        }
      }
      """
    When I send a "PUT" request to "/objects/1000"
    Then the response status should be 404

  Scenario: Successfully partially update an existing object
    Given the API base url is configured
    And I have created a new object
    And I have the following request body:
      """
      {
        "name": "HUAWEI Pura 90s Pro Patched"
      }
      """
    When I send a "PATCH" request to the created object
    Then the response status should be 200
    And the response body should contain "name" with value "HUAWEI Pura 90s Pro Patched"
    And the response object ID should remain unchanged
    And the original object data should remain unchanged
    And the response body should contain a valid update timestamp

  Scenario: Partially update a non-existent object
    Given the API base url is configured
    And I have created a new object
    And I have the following request body:
      """
      {
        "name": "HUAWEI Pura 90s Pro Patched"
      }
      """
    When I send a "PATCH" request to "/objects/1000"
    Then the response status should be 404

  Scenario: Successfully delete an existing object
    Given the API base url is configured
    And I have created a new object
    When I send a "DELETE" request to the created object
    Then the response status should be 200
    And the response should contain a successful deletion message
    When I send a "GET" request to the created object
    Then the response status should be 404

  Scenario: Delete a non-existent object
    Given the API base url is configured
    When I send a "DELETE" request to "/objects/1000"
    Then the response status should be 404