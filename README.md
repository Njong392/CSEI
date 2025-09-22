# CSEI Platform

Vue based self-service portal for microfinance members

# Getting Started
## Prerequisites
- Node.js (>= 18)
- npm

## Installation

```bash
git clone 
cd backend
npm install
cd frontend
npm install
```

## Development
In both the `frontend` and `backend` folders, run;
```bash
npm run dev
```
App runs at: http://localhost:3001

## Configuration
Create a `.env` in the root of the backend folder

```javascript
CLIENT_URL = http://localhost:3001
PORT = <port_number>
DB_NAME = <db_name>
DB_PASSWORD = <db_password>
DB_USER = <db_user>
SERVER_PORT = <server_port>
DB_SERVER = localhost
EMAIL_USER = <email>
EMAIL_PASS = <email_password>
SECRET_ACCESS_TOKEN = <aws_access_token>
AWS_ACCESS_KEY_ID = <aws_access_id>
AWS_SECRET_ACCESS_KEY = <aws_secret_access_key>
AWS_REGION = <aws_region>
S3_BUCKET_NAME = <s3_bucket>
```
The `email_user` in the case above is the email associated to nodemailer. `email_pass` is generated in the "App passwords" section of your Google Account security settings. 

Create a `.env` in the root of the frontend folder
```javascript
VITE_API_URL = http://localhost:4000/api
AWS_ACCESS_KEY_ID = <aws_key_id>
AWS_SECRET_ACCESS_KEY = <aws_secret_access_key>
AWS_REGION = <aws_region>
S3_BUCKET_NAME = <bucket_name>
VITE_S3_BUCKET_URL = <s3_bucket_url>
```


## Project Structure
```plaintext
backend/
 ├─ config/             # Database config and constraints for forms
 ├─ controllers/        # Handler methods
 ├─ middleware/         # Middleware
 ├─ routes/             # Routes
 ├─ utils/              # Small functions for date, amm't formattings etc
documentation/
 ├─ queries/            # Necessary queries 
 ├─ documentation.md.   # Database documentation
frontend/
 ├─ public/       
 ├─ src/                # Vue components
    ├─ assets/          # main.css with custom tailwind 
    ├─ components/       
        ├─ base/        # base components for buttons, fields, pagination etc
        ├─ layout/      # for layout components like sidebars and navbars
        ├─ skeleton/    # for skeleton views
    ├─ config/          # specifying table and page layout
    ├─ locales/         # i18n
    ├─ pages/
        ├─ admin/       # admin specific pages
        ├─ auth/        # login, reset email and password
        ├─ error/       # 404 page
        ├─ member/      # member specific pages
        ├─ prospect/    # prospect application form
    ├─ plugins/         # i18n config file
    ├─ router/          # routes
    ├─ stores/          # pinia stores
    ├─ utils/           # handler functions
    ├─ App.vue          
    ├─ main.js          # entry point
 └─ README.md           # this doc
 
 ```

 ## Key Features
 - Login 
 - Multilingual (Eng and French)
 - Prospects can submit applications
 - Members can submit loan applications
 - Admins can review applications
 - Members can review recent transactions
 - Possibility of downloading bank statements
  
## Development Notes
- State management: Pinia
- Routing: Vue Router
- API client: Fetch API
- Styling: Tailwind CSS
- Internationalization: Vue I18n
- File upload Management: Amazon s3
 
  



