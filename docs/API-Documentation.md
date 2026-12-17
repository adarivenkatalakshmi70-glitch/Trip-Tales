# Trip Tales API: Authentication and Packages (W2)

**Status:** Draft v0.1, 17 December 2026. Not yet agreed by the team.

## 1. Basics

- Base URL for local development: `http://localhost:8000`
- Requests and responses are JSON. Send `Content-Type: application/json` with a request body.
- URLs have **no trailing slash**: `/api/packages`, not `/api/packages/`.
- Field names use `snake_case`.
- CORS allows `http://localhost:5173` and `http://127.0.0.1:5173`.

## 2. Response format

Success:

```json
{
  "success": true,
  "message": "Request successful",
  "data": {}
}
```

Error:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "email": ["This email is already registered."]
  }
}
```

`errors` lists messages by field name. It is `{}` when the error is not about a particular field.

| Status | Meaning |
|---|---|
| 200 | Success (read, update, delete, login) |
| 201 | Created (register, add package) |
| 400 | Missing or invalid input |
| 401 | Not logged in, invalid token, or wrong email or password |
| 403 | Logged in, but not an admin |
| 404 | Not found |
| 405 | Method not allowed |
| 500 | Server error |

Check the status code first. A server error (500) or a wrong URL may return a body that is not JSON.

## 3. Authentication

Register and login return a token. Send it with every protected request:

```
Authorization: Token <token>
```

- The word is `Token`, not `Bearer`.
- `role` is either `user` (traveler) or `admin`.
- An invalid token gets a 401 on **any** endpoint, including public ones. The frontend should then delete the token and ask the user to log in again.
- To log out, the frontend deletes its stored token. There is no logout endpoint.

The server checks the role on every admin endpoint. Hiding a page in React is not enough.

## 4. Objects

### User

| Field | Type | Notes |
|---|---|---|
| `user_id` | number | |
| `name` | text | |
| `email` | text | Unique, stored in lowercase |
| `phone` | text | |
| `role` | text | `user` or `admin` |

The password and its hash are never returned.

### Package

| Field | Type | Rules when creating or editing |
|---|---|---|
| `package_id` | number | Set by the server |
| `title` | text | Required, up to 150 characters |
| `destination` | text | Required, up to 100 characters |
| `duration_days` | whole number | Required, 1 or more |
| `price` | number | Required, more than 0, up to 2 decimal places. Price for one traveler |
| `description` | text | Required |
| `created_at` | date and time | Set by the server, ISO 8601 in UTC |

## 5. Endpoints

| Method and URL | Who can use it |
|---|---|
| `POST /api/auth/register` | Anyone |
| `POST /api/auth/login` | Anyone |
| `GET /api/packages` | Anyone |
| `GET /api/packages/{id}` | Anyone |
| `POST /api/packages` | Admin |
| `PUT /api/packages/{id}` | Admin |
| `DELETE /api/packages/{id}` | Admin |

### 5.1 Register: `POST /api/auth/register`

| Field | Rules |
|---|---|
| `name` | Required, up to 100 characters |
| `email` | Required, valid, not already registered |
| `phone` | Required, 10 to 15 digits, may start with `+` |
| `password` | Required, at least 8 characters, not only numbers, not a very common password |

Every registration creates a `user`. A `role` sent in the request is ignored. "Confirm password" is checked by the frontend only.

Request:

```json
{
  "name": "Asha Rao",
  "email": "asha@example.com",
  "phone": "9876543210",
  "password": "example-password-1"
}
```

Response `201`:

```json
{
  "success": true,
  "message": "Account created",
  "data": {
    "token": "<token>",
    "user": {
      "user_id": 3,
      "name": "Asha Rao",
      "email": "asha@example.com",
      "phone": "9876543210",
      "role": "user"
    }
  }
}
```

Errors: `400`.

### 5.2 Login: `POST /api/auth/login`

The same endpoint serves travelers and admins. The frontend reads `role` to decide which screens to show. Email is not case-sensitive.

Request:

```json
{
  "email": "asha@example.com",
  "password": "example-password-1"
}
```

Response `200`:

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "<token>",
    "user": {
      "user_id": 3,
      "name": "Asha Rao",
      "email": "asha@example.com",
      "phone": "9876543210",
      "role": "user"
    }
  }
}
```

Errors: `400` (a field is missing), `401`:

```json
{
  "success": false,
  "message": "Invalid email or password",
  "errors": {}
}
```

### 5.3 List packages: `GET /api/packages`

Returns active packages, newest first. All query parameters are optional and can be combined.

| Parameter | Effect |
|---|---|
| `destination` | Destination contains this text, ignoring case |
| `min_price` | Price is this or more |
| `max_price` | Price is this or less |

Example: `GET /api/packages?destination=kerala&max_price=20000`

Response `200`:

```json
{
  "success": true,
  "message": "Packages fetched",
  "data": {
    "packages": [
      {
        "package_id": 1,
        "title": "Munnar Hills Getaway",
        "destination": "Munnar, Kerala",
        "duration_days": 4,
        "price": 12500,
        "description": "Tea gardens, viewpoints and a guided nature walk.",
        "created_at": "2026-12-17T10:30:00Z"
      }
    ]
  }
}
```

No match returns `200` with `"packages": []`. Errors: `400` (a price filter is not a number).

### 5.4 Package details: `GET /api/packages/{id}`

Response `200`:

```json
{
  "success": true,
  "message": "Package fetched",
  "data": {
    "package": {
      "package_id": 1,
      "title": "Munnar Hills Getaway",
      "destination": "Munnar, Kerala",
      "duration_days": 4,
      "price": 12500,
      "description": "Tea gardens, viewpoints and a guided nature walk.",
      "created_at": "2026-12-17T10:30:00Z"
    }
  }
}
```

Errors: `404` (no such package, or it was deleted).

### 5.5 Add a package: `POST /api/packages` (admin)

Request:

```json
{
  "title": "Munnar Hills Getaway",
  "destination": "Munnar, Kerala",
  "duration_days": 4,
  "price": 12500,
  "description": "Tea gardens, viewpoints and a guided nature walk."
}
```

Response `201`: message `"Package created"`, `data.package` as in 5.4.

Errors: `400`, `401`, `403`.

### 5.6 Edit a package: `PUT /api/packages/{id}` (admin)

Send all five fields, as in 5.5, even the unchanged ones.

Response `200`: message `"Package updated"`, `data.package` as in 5.4.

Errors: `400`, `401`, `403`, `404`.

### 5.7 Delete a package: `DELETE /api/packages/{id}` (admin)

The package is hidden, not erased, so existing bookings keep their link to it.

Response `200`:

```json
{
  "success": true,
  "message": "Package deleted",
  "data": {}
}
```

Errors: `401`, `403`, `404`.

## 6. What the other workstreams need from this

- **W1:** `users` uses email to log in and has a `role`. An account made with `createsuperuser` must get the role `admin`. `packages` needs an `is_active` column, true by default.
- **W3:** Use the same response format and token. Refuse new bookings for deleted packages, but keep showing them in booking history. `total_price` is `price` × `travelers_count`.
- **W4 and W5:** Build mock data with the field names above, and keep the base URL in one place in `services/`.

## 7. To agree before this is final

1. **Package fields.** The README also lists available slots and a package image. Proposal: leave both out of version 1. The project document treats image uploads as a stretch goal.
2. **Price.** For one traveler, in rupees, sent as a number.
3. **Package details URL.** `GET /api/packages/{id}` is not in the project document's endpoint table. It is added here for the Package Details page.
4. **Delete.** Hides the package. There is no restore option in version 1.
5. **Login.** Token authentication, using email and password. No username.
6. **Errors.** The `success`, `message`, `errors` format in section 2.
7. **Register.** Also logs the new user in, by returning a token.
8. **Paging.** None in version 1. The list returns every matching package.
