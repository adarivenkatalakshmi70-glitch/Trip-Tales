# Database schema

The schema is managed by Django migrations and targets MySQL with `utf8mb4`.
The default table names are `users_user`, `packages_package`, and
`bookings_booking`. Django adds an auto-incrementing `BIGINT` primary key to
each model.

## `users_user`

Based on Django's `AbstractUser`; it includes Django's standard user fields in
addition to the project-specific fields below. The password column stores a
Django password hash, never a plaintext password.

| Field | Database type | Key / constraints | Notes |
|---|---|---|---|
| `id` | `BIGINT` | Primary key | Auto-generated |
| `username` | `VARCHAR(150)` | Unique, not null | Inherited from `AbstractUser` |
| `email` | `VARCHAR(254)` | Unique, not null | Project requirement |
| `password` | `VARCHAR(128)` | Not null | Django-encoded password hash |
| `role` | `VARCHAR(10)` | Not null | `traveler` or `admin`; defaults to `traveler` |
| `phone` | `VARCHAR(16)` | Not null, may be blank | 10 to 15 digits, optional `+` |
| `date_joined` | `DATETIME(6)` | Not null | Inherited from `AbstractUser` |

`AbstractUser` also provides `first_name`, `last_name`, `is_active`, `is_staff`,
`is_superuser`, `last_login`, and the related permission/group tables. The
`role` label is an application role; Django admin access is separately
controlled by `is_staff` and `is_superuser`.

## `packages_package`

| Field | Database type | Key / constraints | Notes |
|---|---|---|---|
| `id` | `BIGINT` | Primary key | Auto-generated |
| `package_name` | `VARCHAR(200)` | Not null | |
| `destination` | `VARCHAR(200)` | Not null | |
| `description` | `LONGTEXT` | Not null | |
| `price` | `DECIMAL(10,2)` | Not null; `price >= 0` | |
| `duration` | `SMALLINT UNSIGNED` | Not null; `duration > 0` | Days |
| `available_slots` | `INT UNSIGNED` | Not null | Defaults to `0` |
| `image` | `VARCHAR(100)` | Nullable/blank allowed | Relative upload path under `packages/` |
| `is_active` | `TINYINT(1)` | Not null | Defaults to `1` |
| `created_at` | `DATETIME(6)` | Not null | Set when the package is added |

## `bookings_booking`

| Field | Database type | Key / constraints | Notes |
|---|---|---|---|
| `id` | `BIGINT` | Primary key | Auto-generated |
| `user_id` | `BIGINT` | Foreign key, not null | References `users_user.id`; deletes cascade |
| `package_id` | `BIGINT` | Foreign key, not null | References `packages_package.id`; deletion is protected |
| `booking_date` | `DATETIME(6)` | Not null | Defaults to the current time |
| `travel_date` | `DATE` | Nullable | Selected date of travel; nullable for existing bookings with no recorded date |
| `travelers_count` | `SMALLINT UNSIGNED` | Not null; `travelers_count > 0` | |
| `total_price` | `DECIMAL(10,2)` | Not null; `total_price >= 0` | |
| `status` | `VARCHAR(10)` | Not null | `pending`, `confirmed`, or `cancelled`; defaults to `pending` |

Each booking refers to exactly one user and one package. A user and a package
can each be referenced by many bookings. Package deletion is restricted while
bookings reference it so booking history is not orphaned.
Existing bookings retain their stored amount when `total_amount` is renamed to
`total_price`. Their `travel_date` remains `NULL` until a genuine travel date is
available; no date is inferred from `booking_date`.

## Constraints and migrations

Email and username uniqueness, role/status choices, field nullability, and
numeric limits are defined on the Django models. Database check constraints
enforce non-negative package prices and booking totals, positive durations,
and positive traveler counts. Django migrations under each app are the
authoritative schema changes; generate and apply them with:

```powershell
cd backend
python manage.py migrate
```

Set `AUTH_USER_MODEL=users.User` in Django settings before the first migration.
This project configures it before any migrations are generated. Do not switch
the user model after creating production tables without a planned data
migration.
