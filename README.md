# Assignment 1 — Movies REST API

- **Student:** Korkem Seitkali
- **Group:** SE-2533
- **Last digit of student ID:** 2
- **Variant:** 2 — Movies
- **Course:** Web Technologies 2 (Back End)

A REST-style JSON API built with pure Node.js and built-in modules, without Express or external runtime dependencies. Movie records are stored in `data/movies.json`.

## Installation and running

Use Node.js LTS 22 or newer.

```sh
npm install
npm start
```

For development with automatic restart after code changes:

```sh
npm run dev
```

On Windows PowerShell, use `npm.cmd install`, `npm.cmd start` and `npm.cmd run dev` if execution policy blocks npm.ps1.

Default address: `http://localhost:3000`. Set the `PORT` environment variable to use a different port.

## Movie fields

| Field | Type | Rule |
| --- | --- | --- |
| title | string | Required, non-empty |
| genre | string | Required, non-empty |
| year | integer | Optional; 1888 to current year |
| rating | number | Optional; 0–10 |
| id | string | Server-generated UUID |
| createdAt | string | Server-generated ISO 8601 timestamp |
| updatedAt | string | Server-generated ISO 8601 timestamp |

POST and PUT validate required fields and all supplied optional fields. PUT replaces the record while keeping its ID and creation time. PATCH validates only supplied movie fields and retains omitted fields. Unknown and server-managed input fields are ignored; an empty PATCH object returns 400.

## API endpoints

Examples below use a POSIX shell (Git Bash on Windows also works). For the ID-based update and delete examples, replace `MOVIE_ID` with the ID returned by POST. The examples should be executed in the listed order to avoid deleting a sample record.

| Method | Endpoint | Description | Success |
| --- | --- | --- | --- |
| GET | / | Student and API information | 200 |
| GET | /api/movies | All movies; optional genre filter | 200 |
| GET | /api/movies/:id | One movie | 200 |
| POST | /api/movies | Create a movie | 201 + Location |
| PUT | /api/movies/:id | Replace a movie | 200 |
| PATCH | /api/movies/:id | Update selected fields | 200 |
| DELETE | /api/movies/:id | Delete a movie | 204, empty body |

### cURL examples

```bash
# GET API information
curl -i http://localhost:3000/

# GET all movies
curl -i http://localhost:3000/api/movies

# GET genres (exact, case-insensitive match)
curl -i 'http://localhost:3000/api/movies?genre=sci-fi'

# POST a test movie; copy the returned id into MOVIE_ID below
curl -i -X POST http://localhost:3000/api/movies \
  -H 'Content-Type: application/json' \
  -d '{"title":"Avatar","genre":"Sci-Fi","year":2009,"rating":7.9}'

MOVIE_ID='replace-with-returned-id'

# GET one movie
curl -i "http://localhost:3000/api/movies/$MOVIE_ID"

# PUT: full replacement
curl -i -X PUT "http://localhost:3000/api/movies/$MOVIE_ID" \
  -H 'Content-Type: application/json' \
  -d '{"title":"Avatar 2","genre":"Sci-Fi","year":2022,"rating":8.5}'

# PATCH: change one field
curl -i -X PATCH "http://localhost:3000/api/movies/$MOVIE_ID" \
  -H 'Content-Type: application/json' -d '{"rating":9.2}'

# DELETE test movie
curl -i -X DELETE "http://localhost:3000/api/movies/$MOVIE_ID"
```

JSON responses use the following formats:

- Single record: `{"data": {...}}`
- List: `{"count": 5, "data": [...]}`
- Error: `{"error": {"status": 404, "message": "Movie not found"}}`

Validation errors also contain a `details` array. The API returns 400 for invalid bodies, 404 for missing routes/records, 405 with an Allow header for unsupported methods and 500 with a generic message for unexpected failures.

## Project structure

- `src/server.js` — HTTP server, request logging and top-level error handling.
- `src/router.js` — URL and method matching.
- `src/handlers.js` — CRUD and filtering.
- `src/storage.js` — async JSON file operations.
- `src/validate.js` — movie validation.
- `src/utils.js` — JSON body parsing and responses.
- `data/movies.json` — initial sample records.
- `postman/assignment1.postman_collection.json` — Postman Collection v2.1.

## Postman testing

Import the JSON collection from the postman folder. Start the server and run the requests in collection order. The POST request saves the newly generated ID in the collection variable `movieId`; GET by ID, PUT, PATCH and DELETE use that ID. DELETE removes only the temporary test record. Each request checks its expected HTTP status. Running the entire collection should leave the five sample movies unchanged.

## AI usage

ChatGPT was used for code suggestions, debugging, review of the implementation against the assignment and automated HTTP checks of a separate copy. 
