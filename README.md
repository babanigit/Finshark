# FinShark 🦈

[![Dotnet](https://img.shields.io/badge/.NET-9.0-512BD4?logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![React](https://img.shields.io/badge/React-18.3-20232A?logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-13.0-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**FinShark** is a full-stack, enterprise-grade financial analysis dashboard and portfolio management application. It enables users to search for corporate stock tickers, inspect detailed financial statements (Income, Balance, and Cash Flow), view historical charts, read SEC filings, and manage customized investment portfolios.

The project is built with a decoupled high-performance **ASP.NET Core Web API** backend, a modern **React SPA (Vite + TypeScript + Tailwind CSS)** frontend, and a **PostgreSQL** database.

---

## 📖 Table of Contents

- [Features](#-features)
- [System Architecture](#%EF%B8%8F-system-architecture)
- [Tech Stack](#-tech-stack)
- [Database Schema](#-database-schema)
- [API Endpoints](#-api-endpoints)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Environment Configuration](#environment-configuration)
  - [Local Setup (Backend & DB)](#local-setup-backend--db)
  - [Local Setup (Frontend)](#local-setup-frontend)
- [Docker & Containerized Execution](#-docker--containerized-execution)
- [Mock Data & Offline Mode](#-mock-data--offline-mode)

---

## 🌟 Features

- 🔍 **Interactive Company Search:** Query company stock tickers (e.g., AAPL, MSFT, TSLA) to fetch rich profiles, real-time prices, and peer details.
- 📈 **Financial Statement Inspection:** Seamlessly toggle between **Income Statements**, **Balance Sheets**, and **Cash Flow Statements** with clear data tables.
- 📊 **Metric Visualizations:** Responsive historical price charts and dividend yield diagrams built using **Recharts**.
- 💼 **Portfolio Watchlist:** Add, review, and remove tracked stocks from a personalized watchlist saved directly to your account.
- 💬 **Discussion & Comments:** Write, edit, and read comments/reviews on specific stock pages. Comments are linked with user accounts and updated in real-time.
- 🔐 **Robust Authentication:** Production-ready authentication using **ASP.NET Core Identity** and secure **JWT Bearer Tokens**.
- ⚡ **Mock Data Fallback:** Instantly switch between the live **Financial Modeling Prep (FMP) API** and mocked local JSON files to avoid API limit caps during development.

---

## 🛠️ System Architecture

```mermaid
graph TD
    Client[React Frontend / SPA] -->|Axios REST Queries| API[ASP.NET Core 9 Web API Gateway]
    API -->|JWT Authentication| Identity[ASP.NET Core Identity & JWT Service]
    API -->|Entity Framework Core| DB[(PostgreSQL Database)]

    subgraph Data Sources
        API -->|Proxy Requests| FMP[Financial Modeling Prep API]
        API -->|Fallback| MockFS[Local JSON Mock Datastore]
    end
```

---

## 💻 Tech Stack

### Backend

- **Runtime:** .NET 9.0 (ASP.NET Core Web API)
- **Database Access:** Entity Framework Core (EF Core)
- **Database Driver:** Npgsql (PostgreSQL Provider) & SQL Server Provider
- **Security:** ASP.NET Core Identity (Role Management & Passwords), JwtBearer JWT Authentication
- **JSON Serialization:** Newtonsoft.Json

### Frontend

- **Build System & bundler:** Vite
- **Library:** React 18 & TypeScript
- **Styling:** Tailwind CSS & Styled Components
- **Data Fetching:** Axios
- **Forms & Validation:** React Hook Form, Yup, @hookform/resolvers
- **Data Visualization:** Recharts (Line charts and historical trends)
- **Router & Toasts:** React Router DOM v7, React Toastify, React Spinners

### Devops & Containerization

- **Database Container:** PostgreSQL 13
- **Container Orchestration:** Docker Compose (supporting production-ready multi-container environments)
- **Static Hosting:** ASP.NET Core serves compiled React build outputs (`dist`) in production with SPA fallback routes.

---

## 🗄️ Database Schema

Entity Framework Core maps the database using Code-First Migrations with a relational model:

```mermaid
erDiagram
    AspNetUsers ||--o{ Portfolios : "has"
    AspNetUsers ||--o{ Comments : "authors"
    Stocks ||--o{ Portfolios : "linked_in"
    Stocks ||--o{ Comments : "contains"

    AspNetUsers {
        string Id PK
        string UserName
        string Email
    }

    Stocks {
        int Id PK
        string Symbol
        string CompanyName
        decimal Purchase
        decimal LastDiv
        string Industry
        long MarketCap
    }

    Portfolios {
        string AppUserId PK, FK
        int StockId PK, FK
    }

    Comments {
        int Id PK
        string Title
        string Content
        DateTime CreatedOn
        int StockId FK
        string AppUserId FK
    }
```

---

## 🔌 API Endpoints

### Authentication & Accounts

| HTTP Method | Route                       | Description                  | Auth Required |
| :---------- | :-------------------------- | :--------------------------- | :------------ |
| `POST`      | `/api/api/account/register` | Register a new user account  | No            |
| `POST`      | `/api/api/account/login`    | Login to receive a JWT Token | No            |

### Stock Catalog (Local DB Cache)

| HTTP Method | Route             | Description                                            | Auth Required |
| :---------- | :---------------- | :----------------------------------------------------- | :------------ |
| `GET`       | `/api/stock`      | Query and list cached stocks (supports search/sorting) | Yes           |
| `GET`       | `/api/stock/{id}` | Get stock details by database ID                       | No            |
| `POST`      | `/api/stock`      | Add a new stock to the local database cache            | No            |
| `PUT`       | `/api/stock/{id}` | Update existing stock information                      | No            |
| `DELETE`    | `/api/stock/{id}` | Delete a stock from the database                       | No            |

### Comments & Discussions

| HTTP Method | Route                   | Description                                            | Auth Required |
| :---------- | :---------------------- | :----------------------------------------------------- | :------------ |
| `GET`       | `/api/comment`          | Retrieve comments (supports filtering & query objects) | Yes           |
| `GET`       | `/api/comment/{id}`     | Retrieve comment by ID                                 | No            |
| `POST`      | `/api/comment/{symbol}` | Write a comment on a stock symbol                      | Yes           |
| `PUT`       | `/api/comment/{id}`     | Edit an existing comment                               | No            |
| `DELETE`    | `/api/comment/{id}`     | Delete a comment                                       | No            |

### Watchlist & Portfolio Management

| HTTP Method | Route                            | Description                                     | Auth Required |
| :---------- | :------------------------------- | :---------------------------------------------- | :------------ |
| `GET`       | `/api/portfolio`                 | Retrieve current authenticated user's portfolio | Yes           |
| `POST`      | `/api/portfolio?symbol={symbol}` | Add stock by symbol to personal portfolio       | Yes           |
| `DELETE`    | `/api/portfolio?symbol={symbol}` | Remove stock from personal portfolio            | Yes           |

### Financial Modeling Prep (FMP) Proxies

These endpoints act as a proxy layer to external APIs or mock datastores.
| HTTP Method | Route | Description |
| :--- | :--- | :--- |
| `POST` | `/api/fmp/getfmp` | Fetch basic stock FMP metrics |
| `POST` | `/api/fmp/getkeymetrics` | Fetch company key metrics |
| `POST` | `/api/fmp/profile` | Fetch company general profile |
| `POST` | `/api/fmp/incomestatement` | Fetch income statement lists |
| `POST` | `/api/fmp/balancesheetstatement`| Fetch balance sheet reports |
| `POST` | `/api/fmp/cashflowstatement` | Fetch cash flow data |
| `POST` | `/api/fmp/stockpeers` | Fetch competitor listings |
| `POST` | `/api/fmp/secfilings` | Fetch SEC 10-K filing list |
| `POST` | `/api/fmp/historicalpricefull` | Fetch historical stock EOD prices |

---

## 🚀 Getting Started

### Prerequisites

- [.NET 9 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/9.0)
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (for PostgreSQL containerization)

### Environment Configuration

#### 1. Backend Config

Create a `.env` file in the root of the project (alongside `Program.cs`):

```env
FMPKey=your_financial_modeling_prep_api_key
JWT__Audience=http://localhost:5222
JWT__Issuer=http://localhost:5222
JWT__SigningKey=your_super_secret_signing_key_at_least_12_characters_long
```

_(Alternatively, configure these settings in `appsettings.Development.json` under the `JWT` and `FMPKey` keys)._

#### 2. Frontend Config

Create a `.env` file inside the `frontend` folder:

```env
VITE_FMI_API_KEY=your_financial_modeling_prep_api_key
VITE_BACKEND_API_URL=/api/
```

---

### Local Setup (Backend & DB)

1. **Start the database:**
   Run PostgreSQL 13 inside a Docker container:

   ```bash
   docker-compose up postgres -d
   ```

   _The DB runs on port `5432` with user `postgres` and password `admin` as defined in `docker-compose.yml`._

2. **Run Migrations & Update Database:**
   Apply backend entity migrations:

   ```bash
   dotnet ef database update
   ```

3. **Run Backend Application:**
   Start the API dev server:
   ```bash
   dotnet run
   ```
   _The server starts listening on port `5222` (`http://localhost:5222`)._

---

### Local Setup (Frontend)

1. **Navigate to the frontend folder:**

   ```bash
   cd frontend
   ```

2. **Install Node Dependencies:**

   ```bash
   npm install
   ```

3. **Start the React dev server:**
   ```bash
   npm run dev
   ```
   _The React development SPA will start on `http://localhost:5173`._

---

## 🐳 Docker & Containerized Execution

To package, deploy, and run the entire ecosystem (both PostgreSQL database and coupled ASP.NET Core server serving frontend assets) seamlessly, use the configured Docker Compose commands.

### Build and Launch the Application Stack:

```bash
docker-compose up --build
```

- This compiles the frontend assets, copies them into the backend container, builds the ASP.NET Core project, and spins up PostgreSQL.
- Access the fully integrated application at `http://localhost:5222`.

---

## Financial data modes

The backend selects the data source using `FinancialData:Mode`. React always calls the same backend endpoints.

- **Static** (default) reads the bundled files in `jsons/`. The included company fundamentals and search snapshot cover AAPL. Peer and price-history coverage follows the individual files. Dividend examples in `dividends.json` use payment dates and are a small historical sample from [Apple Dividend History](https://investor.apple.com/dividend-history/).
- **Live** calls the Financial Modeling Prep stable API. Set `FMPKey` to your FMP API key. Endpoint availability depends on your FMP plan.

Set the mode in `appsettings.json`:

```json
"FinancialData": { "Mode": "Live" }
```

Or set environment variables before starting the backend:

```sh
export FinancialData__Mode=Live
export FMPKey=your_fmp_key
dotnet run
```

Use `FinancialData__Mode=Static` to switch back. Restart after changing environment variables. Live errors are reported to the client and do not silently substitute sample data.

### Financial endpoints

`GET /api/financial/source` returns the selected mode.

`GET /api/financial/search?query=Apple`

`GET /api/financial/{resource}?symbol=AAPL`

Resources are `profile`, `key-metrics`, `income-statement`, `balance-sheet`, `cash-flow`, `peers`, `sec-company`, `price-history`, and `dividends`. Responses are arrays. Unknown symbols in static mode return an empty array. Existing `POST /api/fmp/...` routes remain available for older clients and use the symbol from the request body.

The FMP key is configured on the backend. No frontend FMP key is required. For local Vite development, the `/api` proxy targets the backend on port 5222.

---

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
