# Advanced AI Demand Forecasting Application

This is an end to end working full stack project using FastAPI, SQLAlchemy, JWT, Pandas, Scikit-learn, React, Tailwind CSS, Axios and Recharts.

## Features

1. Register and Login with JWT Authentication
2. Upload CSV or Excel sales dataset
3. Dataset validation using Pandas
4. Missing value handling and duplicate removal
5. AI demand forecasting using Linear Regression
6. Dashboard analytics with total sales, monthly sales, forecast accuracy and top products
7. Colorful real-time style frontend UI
8. Excel and PDF report downloads

## Backend Setup

Open terminal inside backend folder.

```bash
python -m venv venv
venv\Scriptsctivate
pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

Backend runs at:

```text
http://127.0.0.1:8000
```

Swagger API docs:

```text
http://127.0.0.1:8000/docs
```

## MySQL Setup

By default this project uses SQLite so it runs immediately.

To use MySQL, create database:

```sql
CREATE DATABASE ai_forecasting_db;
```

Then create backend/.env file:

```env
DATABASE_URL=mysql+pymysql://root:yourpassword@localhost:3306/ai_forecasting_db
SECRET_KEY=my-secret-key
ACCESS_TOKEN_EXPIRE_MINUTES=1440
```

Run backend again:

```bash
python -m uvicorn app.main:app --reload
```

## Frontend Setup

Open another terminal inside frontend folder.

```bash
npm install
npm run dev
```

Frontend runs at:

```text
http://127.0.0.1:5173
```

## Testing Flow

1. Open frontend URL
2. Register user
3. Login user
4. Go to Upload page
5. Upload backend/sample_sales.csv
6. Go to Forecast page
7. Select dataset
8. Select date column as date
9. Select target column as sales
10. Select product column as product
11. Click Train Model and Predict
12. Open Dashboard page to view analytics
13. Open Reports page to download Excel or PDF report

## Dataset Format Example

```csv
date,product,sales
2025-01-01,Laptop,120
2025-01-02,Laptop,132
2025-01-03,Mobile,90
```

## Important API Endpoints

Authentication:

```text
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

Dataset:

```text
POST /api/datasets/upload
GET  /api/datasets
GET  /api/datasets/{dataset_id}/preview
```

Forecast:

```text
POST /api/forecast/predict
GET  /api/forecast/history
```

Dashboard:

```text
GET /api/dashboard/analytics
```

Reports:

```text
GET /api/reports/{forecast_id}/download?format=excel
GET /api/reports/{forecast_id}/download?format=pdf
```

## Project Structure

```text
backend/app/api       API route files
backend/app/core      configuration, database, security
backend/app/models    SQLAlchemy database models
backend/app/schemas   Pydantic request and response schemas
backend/app/services  dataset, forecasting and report logic
frontend/src/api      Axios API setup
frontend/src/context  Authentication context
frontend/src/pages    Login, Register, Dashboard, Upload, Forecast, Reports
frontend/src/components reusable UI components
```

## Notes

If PowerShell blocks venv activation, run:

```bash
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
venv\Scriptsctivate
```

If MySQL gives access denied, check username, password and database name in backend/.env.
