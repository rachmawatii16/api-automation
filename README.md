# API Automation Tests

## Project Overview

This project contains API tests written with Cucumber and Gherkin. The main suite
covers CRUD operations for the RESTful Objects API. 

## Tech Stack

- Node.js 18 or later
- JavaScript
- Cucumber.js 11
- Gherkin
- Node.js built-in `fetch` and `assert`

## Setup

Prerequisites: Node.js 18 or later and npm.

From the project directory, install the locked dependencies:

```sh
npm ci
```

The Objects suite defaults to `https://api.restful-api.dev`. Its base URL can be
overridden with `API_BASE_URL`; the legacy Posts steps use the same setting. The
Beeceptor Users URL is configured directly in its step definitions.

## Running Tests

Run the configured suite:

```sh
npm test
```

Run only the Objects scenarios (the feature is tagged `@objects`):

```sh
npm test -- --tags "@objects"
```

The Users and Posts features do not have feature tags. These name filters select
their current scenarios:

```sh
npm test -- --name "^(Successfully retrieve a list of users|Validate user response schema|Validate user email format)$"
npm test -- --name "^Get the Artificial Intelligence post-(GET|POST|401|404)$"
```

Run a specific scenario by name:

```sh
npm test -- --name "Successfully create a new object"
```

Run a dry run without sending API requests:

```sh
npm test -- --dry-run
npm test -- --dry-run --tags "@objects"
```

Although Cucumber accepts a feature path, the configured `feature/**/*.feature`
glob is additive. Therefore this command currently still discovers all feature
files; use the Objects tag or a scenario-name filter to limit execution:

```sh
npm test -- feature/objects.feature
```