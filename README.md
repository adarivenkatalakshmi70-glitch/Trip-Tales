# 🌍 Trip Tales – Tourism Management System

**A Web-Based Tourism Management System built using React.js, Python Django, and MySQL.**

## 📌 Project Overview

Trip Tales is a web-based Tourism Management System designed to simplify travel planning and package booking. It provides a user-friendly platform where travelers can explore available tourism packages, register or log in, book trips, and track their booking history.

The system also provides an Admin Dashboard to manage tourism packages, monitor bookings, and oversee platform activities.

The application aims to provide a seamless and organized experience for both travelers and administrators.

## 🎯 Project Objectives

- Provide a centralized platform for tourism package management.
- Allow users to explore and filter available travel packages.
- Implement secure user authentication and role-based access.
- Enable travelers to book packages and track booking history.
- Provide administrators with package and booking management features.
- Maintain reliable data storage using MySQL.
- Develop a responsive and user-friendly interface.

## ✨ Key Features

### 👤 Traveler Module

- User Registration and Login
- Browse Tourism Packages
- Search and Filter Packages
- View Package Details
- Book Travel Packages
- Track Booking History
- View Booking Status

### 🛠️ Admin Module

- Secure Admin Login
- Admin Dashboard
- Add, Update, and Delete Packages
- View All Bookings
- Manage Booking Status
- Monitor Platform Activities

## 🧰 Technology Stack

| Category          | Technologies                            |
| ----------------- | --------------------------------------- |
| Frontend          | React.js, HTML5, CSS3, JavaScript       |
| UI Framework      | Bootstrap                               |
| Backend           | Python, Django                          |
| API               | Django REST Framework, REST APIs (JSON) |
| Database          | MySQL                                   |
| Version Control   | Git, GitHub                             |
| API Communication | Fetch API / Axios                       |
| Testing           | pytest                                  |
| Automation        | GitHub Actions                          |

## 🏗️ System Architecture

The project follows a three-layer architecture:

1. **Frontend Layer:** React.js handles the user interface and interactions.
2. **Backend Layer:** Django processes requests, implements business logic, authentication, and APIs.
3. **Database Layer:** MySQL stores user information, tourism packages, and booking records.

**Application Flow:**

React Frontend → Django REST APIs → MySQL Database

## 🗄️ Database Design

The initial database design includes three major entities:

### 1. User

Stores traveler and administrator information.

- User ID
- Username
- Email
- Password (securely hashed)
- Role

### 2. Package

Stores tourism package information.

- Package ID
- Package Name
- Destination
- Description
- Price
- Duration
- Available Slots
- Package Image
- Active Status

### 3. Booking

Stores travel booking information.

- Booking ID
- User ID (Foreign Key)
- Package ID (Foreign Key)
- Booking Date
- Number of Travelers
- Total Amount
- Booking Status

**Database Relationships:**

- One User can have multiple Bookings.
- One Package can have multiple Bookings.
- Each Booking belongs to one User and one Package.

## 👥 Team Structure & Responsibilities

This project is developed by a team of five members.

| Workstream | Module                              | Responsibilities                                                              |
| ---------- | ----------------------------------- | ----------------------------------------------------------------------------- |
| W1         | Database, Security & Coordination   | Database schema, MySQL integration, role-based access, project coordination   |
| W2         | Authentication & Package APIs       | Authentication endpoints, package APIs, CORS configuration, API contract      |
| W3         | Booking & History APIs              | Booking APIs, booking logic, history retrieval, admin status updates          |
| W4         | Traveler Frontend                   | Traveler interface, package catalog, login, registration, booking and history |
| W5         | Admin Dashboard, QA & Documentation | Admin interface, package CRUD, booking management, testing and documentation  |

## 📁 Project Structure

```text
Trip-Tales/
│
├── backend/
│   ├── manage.py
│   ├── trip_tales/
│   ├── users/
│   ├── packages/
│   ├── bookings/
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── sections/
│   │   ├── data/
│   │   └── services/
│   └── package.json
│
├── database/
│   └── schema-documentation.md
│
├── docs/
│   ├── API-Documentation.md
│   └── Booking-API.md
│
├── start.ps1
├── .gitignore
└── README.md
```

*Note: The folder structure will be updated as development progresses.*

## ⚙️ Run the App

You need Python 3.12, Node.js and, for the normal setup, MySQL 8. In PowerShell, from the project folder:

```powershell
.\start.ps1
```

The script installs what is missing, creates the database tables, adds the sample data and starts both servers.

- Website: http://localhost:5173
- Admin dashboard: http://localhost:5173/admin
- Demo logins: `admin@triptales.test` and `traveler@triptales.test`. Their password is `DEMO_PASSWORD` in `backend/.env`.

**To try it without MySQL**, run `.\start.ps1 -Sqlite`.

**For MySQL**, first create the `trip_tales` database and a user for it, then put them in `backend/.env` (copy `backend/.env.example`). Manual steps and tests are in [backend/README.md](backend/README.md).

If PowerShell refuses to run the script, use `powershell -ExecutionPolicy Bypass -File .\start.ps1`.

## 🔐 Security Practices

- Passwords must be securely hashed.
- Implement role-based access control for Travelers and Admins.
- Validate user inputs on the backend.
- Protect sensitive database credentials using environment variables.
- Never commit `.env` files or passwords to GitHub.
- Restrict administrative operations to authorized users.

## 🔄 GitHub Collaboration Guidelines

To maintain organized development, all team members must follow the GitHub workflow.

### Branch Strategy

| Branch                | Purpose                              |
| --------------------- | ------------------------------------ |
| `main`                | Stable project version               |
| `develop`             | Integration branch                   |
| `feature/database`    | W1 – Database and Security           |
| `feature/auth-api`    | W2 – Authentication and Package APIs |
| `feature/booking-api` | W3 – Booking APIs                    |
| `feature/traveler-ui` | W4 – Traveler Frontend               |
| `feature/admin-ui`    | W5 – Admin Dashboard                 |

### Contribution Workflow

1. Clone the repository.
2. Create or switch to your assigned feature branch.
3. Develop your assigned module.
4. Commit your changes with meaningful commit messages.
5. Push your branch to GitHub.
6. Create a Pull Request targeting `develop`.
7. Get your changes reviewed by another team member.
8. Merge only after approval.

**Important:** Direct commits to the `main` branch are not allowed. Keep the main branch stable and use Pull Requests for collaboration.

## 🧪 Testing

The project will undergo:

- Unit Testing
- API Testing
- Database Integration Testing
- Authentication and Authorization Testing
- Frontend Functional Testing
- End-to-End Testing

Backend testing will use pytest and API testing tools as required.

## 🚀 Future Enhancements

- Online Payment Integration
- Email and Booking Confirmation Notifications
- User Reviews and Ratings
- Travel Recommendations
- Advanced Package Search and Filtering
- Interactive Maps and Location Services

## 📌 Project Status

**Status:** Under Development

This project is currently being developed collaboratively by a team of five members.

## 👩‍💻 Contributors

| Member   | Workstream                               | Name          |
| -------- | ---------------------------------------- | ------------- |
| Member 1 | W1 – Database, Security & Coordination   | Venkata Lakshmi|
| Member 2 | W2 – Authentication & Package APIs       | To be updated |
| Member 3 | W3 – Booking & History APIs              | To be updated |
| Member 4 | W4 – Traveler Frontend                   | To be updated |
| Member 5 | W5 – Admin Dashboard, QA & Documentation | To be updated |

---

**Trip Tales – Making Travel Planning Simpler! 🌍✈️**
