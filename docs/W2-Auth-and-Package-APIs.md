# W2: Authentication and Package APIs

## Purpose

W2 is the part of the Django backend that the traveler and admin screens use to sign people in and to show and manage tour packages. It works on the database models built by W1 and returns JSON.

## Endpoints

| Method and URL | Who can use it | What it does |
| --- | --- | --- |
| `POST /api/auth/register` | Anyone | Creates a traveler account and logs it in |
| `POST /api/auth/login` | Anyone | Checks email and password, returns a token and the role |
| `GET /api/packages` | Anyone | Lists active packages, newest first, with destination and price filters |
| `GET /api/packages/{id}` | Anyone | Returns one package |
| `POST /api/packages` | Admin | Adds a package |
| `PUT /api/packages/{id}` | Admin | Edits a package |
| `DELETE /api/packages/{id}` | Admin | Removes a package from the catalog |

Request and reply examples are in [API-Documentation.md](API-Documentation.md).

## Technology

Python 3.12, Django 5.2, Django REST Framework (token authentication), django-cors-headers and MySQL 8.

## How it works

A request from React reaches a URL in `users/urls.py` or `packages/urls.py`. The view checks who is asking, a serializer checks the input, and the Django ORM reads or writes MySQL. Every reply has `success`, `message` and either `data` or `errors`.

The serializers translate between the names in the API contract and the column names in the database, for example `title` to `package_name`. The frontend therefore doesn't depend on how the tables are named.

## Security

- Passwords are stored only as Django password hashes and are never sent back.
- Weak passwords are refused: under 8 characters, only numbers, very common, or too like the user's name or email.
- The role is set by the server. A role sent during registration is ignored.
- The server checks the admin role on every write request. Hiding a page in React is not relied on.
- A wrong email and a wrong password give the same message.
- Only the React development addresses may call the API from a browser. Others can be set in `CORS_ALLOWED_ORIGINS`.
- The ORM builds parameterised queries, which protects against SQL injection.
- Secrets are read from `.env`, which is not committed.

## Database changes made by W2

- `users_user.phone`, because registration collects a phone number.
- `packages_package.created_at`, so packages can be listed newest first.

Deleting a package sets `is_active` to false. The row stays, so old bookings still point to it.

## Testing

Automated tests cover registration, login, roles, filters, validation, adding, editing and deleting packages, CORS and the sample data command. Run them with `pytest` from `backend`. A Postman collection for checking a running server is in `docs/postman/`.

## Sample data

`python manage.py seed_demo` adds the 26 packages shown on the website, one admin and one traveler. The demo password comes from `DEMO_PASSWORD` in `.env`.

## Limitations and next steps

- No pagination.
- No limit on repeated login attempts.
- Tokens don't expire, and there is no logout endpoint.
- Package images and available slots are not in the API.
- The website keeps package photos and itineraries in its own files, matched by package name.
