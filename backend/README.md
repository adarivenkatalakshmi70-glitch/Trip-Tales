# Trip Tales backend

Django REST API on the W1 MySQL database. The endpoints are described in
[`docs/API-Documentation.md`](../docs/API-Documentation.md).

## Set up (Windows PowerShell)

Python 3.12 and MySQL 8 are needed. Run these from the `backend` folder.

```powershell
py -3.12 -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```

Edit `.env`: set a long random `DJANGO_SECRET_KEY` and your MySQL details.
Create the `trip_tales` database (`utf8mb4`) in MySQL, then:

```powershell
python manage.py migrate
python manage.py seed_demo
python manage.py runserver
```

Before `seed_demo`, set `DEMO_PASSWORD` in `.env`. It adds 6 sample packages,
`admin@triptales.test` and `traveler@triptales.test`, both with that password.
Run it only on a development database. For your own admin account use
`python manage.py createsuperuser`.

## Tests

```powershell
pip install -r requirements-dev.txt
pytest
```

The MySQL user needs rights on `test_trip_tales` as well.

To check a running server with Postman, import
`docs/postman/Trip-Tales-W2.postman_collection.json`, set the `demoPassword`
variable to your `DEMO_PASSWORD`, and run the whole collection.

## Not connected yet

The booking code in `bookings/` (`views.py`, `serializers.py`, `urls.py`) is not
in `trip_tales/urls.py`. It expects `Booking.travel_date`, `Booking.total_price`
and `Package.title`, which the database models do not have.
