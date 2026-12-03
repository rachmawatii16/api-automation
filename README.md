# API automation tests

This project uses Cucumber to test the posts API at
`https://dummy-json.mock.beeceptor.com/posts`.

## Run

```sh
npm install
npm test
```

Set `API_BASE_URL` to use a different API host. The test sends a GET request to
`/posts` and verifies the response status and the expected post title and body.
