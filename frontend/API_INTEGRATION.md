# Trip Tales India — W4 Frontend API Integration

This frontend uses Axios (`src/services/apiClient.js`) for the documented W2 authentication and package APIs.

## Configuration

Base URL defaults to `http://localhost:8000` (configurable via `VITE_API_BASE_URL` in `frontend/.env`, normalized cleanly without double `/api`):

```env
VITE_API_BASE_URL=http://localhost:8000
```

## Connected W2 Endpoints (No Trailing Slashes)

### Authentication (`src/services/authService.js`)
- `POST /api/auth/register` — `{ name, email, phone, password }` → reads `data.token` and `data.user`.
- `POST /api/auth/login` — `{ email, password }` → reads `data.token` and `data.user`.
- Successful API responses use the W2 envelope `{ success, message, data }`; errors use `{ success, message, errors }`.
- Protected requests attach `Authorization: Token <token>` (never Bearer). Login and registration omit stored tokens; a `401` from a protected request clears the stored session.

### Packages (`src/services/packageService.js`)
- `GET /api/packages` → reads `data.packages`.
- `GET /api/packages/{id}` → reads `data.package`.
- Package records use the W2 fields `package_id`, `title`, `destination`, `duration_days`, `price`, `description`, and `created_at`.
- Admin CRUD helpers use `POST /api/packages`, `PUT /api/packages/{id}`, and `DELETE /api/packages/{id}` with the documented package fields.
- W2 does not return images or available slot counts. Images use local presentation assets; the traveler UI does not claim API capacity or show a sold-out state.
- Package pages provide loading, empty, API/network error, and retry states. There is no dummy package fallback; a last confirmed package cache may be shown during a transient outage.

### W3 booking dependency (`src/services/bookingService.js`)
- The available W3 implementation (`origin/feature/bookings-api`) documents `GET /api/bookings`, `POST /api/bookings` with `package_id`, `travel_date`, and `travelers_count`, plus admin-only `PATCH /api/bookings/{id}/status`.
- Traveler booking-detail and cancellation endpoints are not documented or implemented in that branch; this frontend does not call invented routes.
- W4 booking creation/history/status currently use clearly labeled browser-local previews. They are not sent to W3 and are not backend-confirmed bookings.
