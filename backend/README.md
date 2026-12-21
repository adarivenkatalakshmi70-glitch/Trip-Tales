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
python manage.py createsuperuser
python manage.py runserver
```

`createsuperuser` makes the admin account. You log in to the API with its email.

## Tests

```powershell
python manage.py test users packages
```

The MySQL user needs rights on `test_trip_tales` as well.

## Not connected yet

The booking code in `bookings/` (`views.py`, `serializers.py`, `urls.py`) is not
in `trip_tales/urls.py`. It expects `Booking.travel_date`, `Booking.total_price`
and `Package.title`, which the database models do not have.
