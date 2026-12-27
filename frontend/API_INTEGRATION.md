# Frontend and API

The traveler website and the admin dashboard are one React app. The admin pages are under `/admin`.

The API is described in [API-Documentation.md](../docs/API-Documentation.md) and [Booking-API.md](../docs/Booking-API.md). All calls go through `src/services/apiClient.js`. Endpoints start with `/api`, and the server address defaults to `http://127.0.0.1:8000`. To use another address, set `VITE_API_BASE_URL` in `frontend/.env`.

The database decides which packages exist and their name, destination, duration, price and description. Photos and itineraries come from `src/data/`, matched by package name. A package that an admin adds, or renames, is shown with a general photo and no itinerary.

## Kept in the browser only

These features have no API yet, so their data stays in the visitor's browser:

- Saved wishlist, saved trips and the trip planner
- Destination reviews (the sample ones are labelled as demo)
- Currency and language preferences

Hotel category and room sharing on the package and compare pages are estimates. A booking is charged price × travellers, and 5% GST is not included.
