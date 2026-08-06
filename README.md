# API Testing with Jest and Supertest

This repository contains a small Node.js project for testing the Restful Booker API using Jest and Supertest.

## Project contents

- `tests/` - Jest test suites for authentication, booking creation, retrieval, update, patch, and delete scenarios
- `tests/api.helpers.js` - shared API configuration and helper functions
- `package.json` - project dependencies and test command

## How to run tests

Install dependencies and run the test suite:

```bash

npm install
npm test

```

The suite exercises both success and error paths for the Restful Booker API.
