Feature: Users API
  As an API consumer
  I want to retrieve users
  So that I can verify the returned user list

  Scenario: Successfully retrieve a list of users
    Given the API base url is configured
    When user sends a GET request to "/users"
    Then the response status code should be 200
    And the response body should be an array
    And the user list should not be empty

  Scenario: Validate user response schema
    When user sends a GET request to "/users"
    Then the response status code should be 200
    And each user should match the expected user schema

  Scenario: Validate user email format
    When user sends a GET request to "/users"
    Then the response status code should be 200
    And each user should have a valid email format

