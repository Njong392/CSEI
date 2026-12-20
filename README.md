# CSEI Platform

A self-service portal for microfinance members, built with Vue 3, Express and SQL Server. Members follow their account and apply for loans, prospects apply to join, and administrators review both. The interface is available in English and French.

![Member dashboard](documentation/screenshots/dashboard.png)

> All names, amounts and contact details in the screenshots are fictional.

## Features

**Members**
- View account balance and recent transactions, filtered by period
- Download an account statement as a PDF
- Apply for a loan with guarantors and an engagement letter, then track its status
- Read announcements and update their profile
- Invite prospects with a personal referral link

**Prospects**
- Apply for membership through a referral link, with supporting documents

**Administrators**
- Search, filter and review loan applications
- Review prospect applications
- Post and delete announcements

## Screenshots

### Members

| My loans | Loan application |
| --- | --- |
| ![List of a member's loan applications](documentation/screenshots/my-loans.png) | ![Loan application form](documentation/screenshots/loan-application.png) |

| French interface | Login |
| --- | --- |
| ![Dashboard in French](documentation/screenshots/dashboard-fr.png) | ![Login page](documentation/screenshots/login.png) |

### Administrators

| Loan applications | Loan review |
| --- | --- |
| ![Loan applications table](documentation/screenshots/admin-loans.png) | ![Loan application review page](documentation/screenshots/admin-loan-detail.png) |

| Prospect applications | Announcements |
| --- | --- |
| ![Prospect applications table](documentation/screenshots/admin-prospects.png) | ![Announcements page](documentation/screenshots/announcements.png) |

### Prospects and mobile

| Membership application | Mobile dashboard |
| --- | --- |
| ![Membership application form](documentation/screenshots/prospect-form.png) | <img src="documentation/screenshots/dashboard-mobile.png" alt="Dashboard on a phone" width="240"> |

## Tech stack

| Area | Tools |
| --- | --- |
| Frontend | Vue 3, Vite, Pinia, Vue Router, Vue I18n, Tailwind CSS |
| Backend | Node.js, Express 5, JWT sessions in cookies |
| Database | Microsoft SQL Server |
| Files | Amazon S3 for uploads, PDFKit for statements |
| Email | Nodemailer with Gmail |

## Getting started

### Prerequisites

- Node.js 18 or later, and npm
- A SQL Server instance with the project database. The schema and setup queries are not included in this repository; ask the maintainer for them
- An S3 bucket for file uploads
- A Gmail account with an app password for outgoing email

### 1. Install

From the root of the cloned repository:

```bash
npm install --prefix backend
npm install --prefix frontend
```

### 2. Configure

Create `backend/.env`:

```ini
PORT=4000
CLIENT_URL=http://localhost:3001

DB_SERVER=localhost
SERVER_PORT=<sql_server_port>
DB_NAME=<db_name>
DB_USER=<db_user>
DB_PASSWORD=<db_password>

SECRET_ACCESS_TOKEN=<long_random_string>

EMAIL_USER=<gmail_address>
EMAIL_PASS=<gmail_app_password>

AWS_ACCESS_KEY_ID=<aws_access_key_id>
AWS_SECRET_ACCESS_KEY=<aws_secret_access_key>
AWS_REGION=<aws_region>
S3_BUCKET_NAME=<s3_bucket>
```

- `PORT` is the API port. `SERVER_PORT` is the SQL Server port.
- `SECRET_ACCESS_TOKEN` signs the session tokens. Use a long random value.
- `EMAIL_PASS` is generated under "App passwords" in the Google Account security settings.

Create `frontend/.env`:

```ini
VITE_API_URL=http://localhost:4000/api
```

Never commit either `.env` file, and never put secrets in the frontend one.

### 3. Run

Start each in its own terminal:

```bash
npm run dev --prefix backend
```

```bash
npm run dev --prefix frontend
```

Open http://localhost:3001.

To build the frontend for production, run `npm run build --prefix frontend`. The output goes to `frontend/dist`.

## Project structure

```plaintext
backend/
├─ config/          # Database connection and required form fields
├─ controllers/     # Request handlers
├─ middleware/      # Authentication and role checks
├─ routes/          # API routes
├─ utils/           # PDF, email, S3 and formatting helpers
└─ server.js        # Entry point
documentation/
├─ screenshots/     # Images used in this README
└─ README.md        # Database setup notes
frontend/
└─ src/
   ├─ components/   # Base, layout and skeleton components
   ├─ config/       # Table and page configuration
   ├─ locales/      # English and French translations
   ├─ pages/        # Admin, auth, error, member and prospect pages
   ├─ plugins/      # i18n setup
   ├─ router/       # Routes and access guards
   ├─ stores/       # Pinia stores
   └─ utils/        # Helper functions
```

## API overview

All routes are prefixed with `/api`.

| Route | Purpose |
| --- | --- |
| `/members` | Login, profile, transactions, statements, password reset |
| `/prospects` | Membership applications and their review |
| `/loans` | Loan applications, review and statistics |
| `/announcements` | Announcements |
