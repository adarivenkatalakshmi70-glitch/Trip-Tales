# Trip Tales - Login and Package APIs (W2)

This is my first draft of the APIs for W2. Please go through it and tell me if anything should change, especially the points at the end.

## Common things

While developing, the backend runs at `http://localhost:8000`, and React (at `http://localhost:5173` or `http://127.0.0.1:5173`) is allowed to call it. We send and receive JSON (`Content-Type: application/json`). Don't put a slash at the end of a URL, so it is `/api/packages` and not `/api/packages/`.

When a request works, the reply looks like this:

```json
{
  "success": true,
  "message": "Request successful",
  "data": {}
}
```

When it fails:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "email": ["This email is already registered."]
  }
}
```

`errors` tells which field is wrong. If the problem isn't with a field, it is just `{}`.

Status codes we use:

- 200 - it worked
- 201 - something new was created
- 400 - some input is missing or wrong
- 401 - not logged in, bad token, or wrong email/password
- 403 - logged in, but only admin can do this
- 404 - not found
- 405 - wrong method for that URL
- 500 - server error

Check the status code first, because a server error or a wrong URL may not return JSON.

## Login token

After register or login you get a token. Send it in the header for anything that needs login:

```
Authorization: Token <token>
```

Note that it is `Token`, not `Bearer`. If the token is wrong, you get 401 even on pages that don't need login, so delete it and ask the user to log in again. Register and login are the exception: they ignore the header, so an old token can't block signing in. For logout, the frontend just deletes the token.

There are two roles, `user` and `admin`. The backend checks the role for every admin request. Hiding the admin page in React is not enough.

## What we store

A user has `user_id`, `name`, `email`, `phone` and `role`. Email is unique and saved in small letters. The password is never sent back.

A package has:

- `package_id` - given by the server
- `title` - up to 150 characters
- `destination` - up to 100 characters
- `duration_days` - whole number, at least 1
- `price` - price for one person, more than 0, up to 2 decimals
- `description`
- `created_at` - added by the server (UTC)

Everything except the id and date is required.

## Register

`POST /api/auth/register` (anyone)

```json
{
  "name": "Asha Rao",
  "email": "asha@example.com",
  "phone": "9876543210",
  "password": "example-password-1"
}
```

- name: up to 100 characters
- email: must be valid and not used before
- phone: 10 to 15 digits, can start with `+`
- password: at least 8 characters, not only numbers, not a very common one

All of these are required. Everyone who registers becomes a `user`, even if they send a role. "Confirm password" is checked only on the frontend.

Reply (201), or 400 if something is wrong:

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

## Login

`POST /api/auth/login` (anyone)

```json
{
  "email": "asha@example.com",
  "password": "example-password-1"
}
```

Travelers and admin both use this. The frontend looks at `role` to decide what to show. Capital letters in the email don't matter.

Reply (200):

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

A missing field gives 400. A wrong email or password gives 401:

```json
{
  "success": false,
  "message": "Invalid email or password",
  "errors": {}
}
```

## List packages

`GET /api/packages` (anyone)

Shows all packages, newest first. You can filter with `destination` (part of the name is enough), `min_price` and `max_price`, one or more together. For example:

`GET /api/packages?destination=kerala&max_price=20000`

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

If nothing matches, you get an empty list. If a price filter isn't a number, you get 400.

## One package

`GET /api/packages/{id}` (anyone)

This is for the Package Details page.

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

You get 404 if it doesn't exist or was deleted.

## Add a package

`POST /api/packages` (admin)

```json
{
  "title": "Munnar Hills Getaway",
  "destination": "Munnar, Kerala",
  "duration_days": 4,
  "price": 12500,
  "description": "Tea gardens, viewpoints and a guided nature walk."
}
```

Replies with 201, the message "Package created" and the new package. Errors: 400, 401, 403.

## Edit a package

`PUT /api/packages/{id}` (admin)

Send all five fields like in "Add a package", even the ones you didn't change. Replies with 200, "Package updated" and the package. Errors: 400, 401, 403, 404.

## Delete a package

`DELETE /api/packages/{id}` (admin)

We only hide the package, so old bookings don't break.

```json
{
  "success": true,
  "message": "Package deleted",
  "data": {}
}
```

Errors: 401, 403, 404.

## Notes for the team

- W1: we log in with email, and users need a `role`. If an admin is made with `createsuperuser`, the role should be `admin`. Packages need an `is_active` column (true by default).
- W3: please use the same reply format and token. Don't allow new bookings for deleted packages, but still show old ones in history. `total_price` = `price` x `travelers_count`.
- W4 and W5: you can make dummy data with these field names. Keep the backend URL in one place inside `services/`.

## Points to decide

1. The README also mentions available slots and a package image. I left them out for now.
2. Price is per person, in rupees, sent as a number. With a number, React can sort, compare and show totals without converting text first. Django sends decimals as text by default, so we will have to change that setting.
3. I added `GET /api/packages/{id}`, which isn't in the project document. The Package Details page needs one package. If someone refreshes that page or opens its link directly, we only have the id, and loading the whole list to find one package is wasteful.
4. Delete only hides the package. Bookings are linked to packages, so erasing one would either be blocked by the database or take people's booking history with it. There is no restore yet because we were only asked for add, edit and delete. We can add it later if needed.
5. Login is with email and password, using a token. No username.
6. Error replies use `success`, `message` and `errors`.
7. Registering also logs you in.
8. No pagination for now.

## How the API maps to the W1 database

| API name | Database column |
| --- | --- |
| `user_id` | `users_user.id` |
| `name` | `users_user.first_name` |
| `phone` | `users_user.phone` (added by W2) |
| role `user` | `users_user.role` = `traveler` |
| `package_id` | `packages_package.id` |
| `title` | `packages_package.package_name` |
| `duration_days` | `packages_package.duration` |
| `created_at` | `packages_package.created_at` (added by W2) |
| delete | sets `packages_package.is_active` to false |

`available_slots` and `image` exist in the database but are not in the API yet (point 1 above).
