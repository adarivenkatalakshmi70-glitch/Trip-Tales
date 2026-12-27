# Trip Tales - Booking APIs (W3)

Uses the same base URL, reply format and token as the [W2 APIs](API-Documentation.md).
All requests need `Authorization: Token <token>`. No trailing slash.

## Booking fields

| Field | Meaning |
| --- | --- |
| `booking_id` | given by the server |
| `package_id` | the package booked |
| `package_name`, `destination` | from the package |
| `traveler_name`, `traveler_email` | from the account that booked |
| `travel_date` | `YYYY-MM-DD` |
| `travelers_count` | 1 to 50 (the website offers up to 12) |
| `total_price` | package price x travelers_count, set by the server |
| `status` | `pending`, `confirmed` or `cancelled` |
| `created_at` | when it was booked (UTC) |

## Create a booking

`POST /api/bookings` (logged-in user)

```json
{"package_id": 1, "travel_date": "2027-01-20", "travelers_count": 2}
```

- `travel_date` must be after today.
- Deleted packages can't be booked.
- The server sets `total_price` and `status` (`pending`). Values sent for them are ignored.

Reply (201), message "Booking created", the booking in `data.booking`.

## List bookings

`GET /api/bookings`

Users see their own bookings and admins see all, latest travel date first. The list is in `data.bookings`. The website builds Booking History from this list.

## One booking

`GET /api/bookings/{booking_id}` (its owner or an admin)

## Cancel a booking

`PATCH /api/bookings/{booking_id}/cancel` (its owner)

Only before the travel date. Cancelling twice gives 400.

## Update status

`PATCH /api/bookings/{booking_id}/status` (admin)

```json
{"status": "confirmed"}
```

Reply (200), message "Status updated", the booking in `data.booking`.

## Errors

- 400 - missing or wrong input
- 401 - not logged in or bad token
- 403 - only an admin can do this
- 404 - booking not found, or it belongs to someone else
