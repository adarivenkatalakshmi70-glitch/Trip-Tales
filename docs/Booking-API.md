# Trip Tales - Booking APIs (W3) - Draft

Uses the same base URL, reply format and token as the W2 APIs.
All requests need: `Authorization: Token <token>`. No trailing slash.

## Booking fields

`booking_id`, `package_id`, `package_title`, `travel_date` (YYYY-MM-DD),
`travelers_count`, `total_price`, `status`, `created_at`

`status` is `Pending`, `Confirmed` or `Cancelled`.

## Create a booking

`POST /api/bookings` (logged-in user)

```json
{"package_id": 1, "travel_date": "2027-01-20", "travelers_count": 2}
```

- `travel_date` must be after today
- `travelers_count` is at least 1
- Deleted packages cannot be booked
- The server sets `total_price` (price x travelers_count) and `status` (Pending)

Reply (201):

```json
{
  "success": true,
  "message": "Booking created",
  "data": {
    "booking": {
      "booking_id": 1,
      "package_id": 1,
      "package_title": "Munnar Hills Getaway",
      "travel_date": "2027-01-20",
      "travelers_count": 2,
      "total_price": 25000,
      "status": "Pending",
      "created_at": "2026-12-17T10:30:00Z"
    }
  }
}
```

## Booking history

`GET /api/bookings`

Users see their own bookings. Admins see all. Latest travel date first.
The list is in `data.bookings`, with the same fields as above.

## Update status

`PATCH /api/bookings/{booking_id}/status` (admin)

```json
{"status": "Confirmed"}
```

Reply (200): message "Status updated", booking in `data.booking`.

## Errors

- 400 - missing or wrong input
- 401 - not logged in or bad token
- 403 - only admin can do this
- 404 - booking not found
