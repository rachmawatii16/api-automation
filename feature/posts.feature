Feature: Posts API
  As an API consumer
  I want to retrieve posts
  So that I can verify the returned post data

Scenario: Get the Artificial Intelligence post-GET
    Given the API base url is configured
    When I send a "GET" request to "/objects"
    Then the response status should be 200

Scenario: Get the Artificial Intelligence post-POST
    Given the API base url is configured
    When I send a "POST" request to "/objects"
    Then the response status should be 400
    And the response body should contain "error" with value "rachmawati"

Scenario: Get the Artificial Intelligence post-401
    Given the API base url is configured
    When user send a "POST" request to "/objects123"
    Then the response status should be 401
    And the response body should contain "message" with value "Unauthorized path"

Scenario: Get the Artificial Intelligence post-404
    Given the API base url is configured
    When I send a "GET" request to "/objects/100"
    Then the response status should be 404
    And the response body should contain "error" with value "Object with id=100 was not found."
