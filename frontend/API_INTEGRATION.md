# Trip Tales India — W4 Frontend API Integration Notes

This frontend uses Axios (`src/services/apiClient.js`) configured for the team's planned Django REST Framework backend (`W2` Auth & Package APIs + `W3` Booking & History APIs).

## Environment Configuration

Set `VITE_API_BASE_URL` in `frontend/.env` when connecting to Django:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

## Expected Endpoints

### W2 — Authentication & Packages
- `POST /auth/register/` — `{ username, email, password, full_name, phone, city, role }`
- `POST /auth/login/` — `{ username, email, password }` → `{ access | token, user }`
- `POST /auth/logout/`
- `GET /packages/` — Returns active packages matching `{ id, package_name, destination, description, price, duration, available_slots, package_image, active_status }`
- `GET /packages/:id/` — Returns single package details

### W3 — Bookings, History & Status
- `GET /bookings/` — Traveler's bookings
- `GET /bookings/history/` — Chronological booking archive
- `GET /bookings/:id/` — Live booking status & fare details
- `POST /bookings/` — `{ package_id, travel_date, number_of_travelers, departure_city, lead_name, lead_email, lead_phone, special_requests, total_amount }`
- `PATCH /bookings/:id/cancel/` — Cancels an eligible reservation

## Current Repository Status

The `backend/` Django service is not yet present in `D:\Trip-Tales`. Until W2/W3 endpoints are running, `authService.js`, `packageService.js`, and `bookingService.js` fall back transparently to a clearly labeled `local-preview` mode backed by `PACKAGES_CATALOG` and `localStorage` so every W4 user flow can be tested end-to-end without broken states.
