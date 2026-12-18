# Trip Tales India — W5 Admin Dashboard API Integration

This workspace implements the **W5 Admin Dashboard** using Axios (`src/services/apiClient.js`) aligned with the W2 (`docs/API-Documentation.md`) and W3 (`Booking-API.md`) Django REST API contracts.

## Environment Configuration

Set `VITE_API_BASE_URL` in `frontend/.env` when connecting to the Django backend:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

## Endpoints Used

- `POST /auth/login` — `{ email, password }` → `{ success, message, data: { token, user } }`
- `GET /packages` — Fetch active tour packages
- `POST /packages` — Create package (`{ title, destination, duration_days, price, description }`)
- `PUT /packages/{id}` — Update package
- `DELETE /packages/{id}` — Soft-delete package
- `GET /bookings` — Admin fetches all customer bookings
- `PATCH /bookings/{id}/status` — Update booking status (`{ status: "Confirmed" | "Cancelled" }`)

All authenticated requests send `Authorization: Token <token>` without trailing slashes.

## Local Preview Mode

When the Django server is offline, `authService.js` and `adminService.js` automatically fall back to `local-preview` mode backed by `localStorage` so all Admin CRUD and booking approval flows can be tested end-to-end.

- **Demo Admin Email:** `admin@triptales.in`
- **Demo Admin Password:** `AdminIndia@2026`
