# 🏢 SmartBusiness Management Platform

> **Enterprise ERP + CRM + AI Platform** — Built for Sri Lankan businesses with full LKR currency support, IRD 18% VAT compliance, and an offline AI Copilot powered by Llama3.

<p align="center">
  <img src="https://img.shields.io/badge/.NET-8.0-512BD4?logo=dotnet&logoColor=white" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/PostgreSQL-17-4169E1?logo=postgresql&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/License-MIT-green" />
</p>

---

## 📌 Overview

**SmartBusiness** is a full-stack SaaS-style Enterprise Resource Planning (ERP) + Customer Relationship Management (CRM) platform designed for Sri Lankan enterprises. It combines:

- 🏦 **Financial management** with 18% IRD VAT compliance
- 👥 **Human Resource Management (HRM)** with attendance & leave tracking
- 📦 **Inventory & Warehouse management** with low-stock alerts
- 🤝 **CRM pipeline** for leads and deal tracking
- 🤖 **Offline AI Copilot** powered by Ollama + Llama3
- 🔒 **Role-Based Access Control (RBAC)** with JWT authentication

---

## 🏗️ Architecture

```
SmartBusinessPlatform.sln
├── src/
│   ├── SmartBusiness.Api            # ASP.NET Core 8 Web API (REST + Swagger)
│   ├── SmartBusiness.Application    # DTOs, Use Cases, Application Layer
│   ├── SmartBusiness.Domain         # Core Entities & Business Rules
│   ├── SmartBusiness.Infrastructure # EF Core DbContext, Auth, AI Services
│   └── SmartBusiness.Client         # React 19 + TypeScript + Vite Frontend
├── docker-compose.yml               # Docker: PostgreSQL + Redis + API
├── .gitignore
└── README.md
```

### Clean Architecture Layers

| Layer | Project | Responsibility |
|---|---|---|
| **Presentation** | `SmartBusiness.Api` | REST Controllers, Swagger, CORS |
| **Application** | `SmartBusiness.Application` | DTOs, Use Cases |
| **Domain** | `SmartBusiness.Domain` | Entities, Business Rules |
| **Infrastructure** | `SmartBusiness.Infrastructure` | EF Core, JWT Auth, Ollama AI |
| **Frontend** | `SmartBusiness.Client` | React + TypeScript SPA |

---

## ✨ Features

### 🔒 Authentication & RBAC
- JWT Bearer token authentication
- 5 role types: `Admin`, `Manager`, `Accountant`, `HR`, `Employee`
- Role-gated navigation — users only see permitted modules
- Offline fallback login for demo mode

### 📊 Executive Dashboard
- Live KPI cards (Revenue, Pipeline, Stock Alerts, Headcount)
- Real-time data fetched from PostgreSQL via REST API
- Graceful fallback to seeded demo data if API is offline

### 👥 Human Resource Management (HRM)
- Employee registry with NIC, department, salary (LKR)
- Attendance check-in/check-out tracking
- Leave request submission and approval workflow

### 🤝 CRM — Sales Pipeline
- Lead management with estimated value (LKR)
- Pipeline stages: New → Qualified → Proposal → Negotiation → Won/Lost
- Customer database with district & industry tracking

### 📦 Inventory Management
- Product catalog with SKU, barcode, cost/unit price (LKR)
- Real-time stock level monitoring
- Automatic low-stock alerts when quantity ≤ reorder level

### 💰 Sales & Invoicing
- Invoice creation with automatic 18% IRD VAT calculation
- Invoice status tracking: Draft → Pending → Paid
- District-level revenue breakdown

### 📈 Finance & Expenses
- Expense logging by category
- Net income = Total Revenue − Total Expenses
- VAT summaries for IRD reporting

### 🤖 AI Copilot (Offline Llama3)
- Powered by Ollama running locally (no cloud dependency)
- Context-aware responses about LKR revenue, VAT, inventory
- Full chat interface with message history

---

## 🛠️ Tech Stack

### Backend
| Technology | Version | Purpose |
|---|---|---|
| **ASP.NET Core** | 8.0 | Web API Framework |
| **Entity Framework Core** | 8.0 | ORM + Migrations |
| **Npgsql** | Latest | PostgreSQL Driver |
| **JWT Bearer** | 8.0 | Authentication |
| **Swagger / Swashbuckle** | 6.6 | API Documentation |
| **Serilog** | 8.0 | Structured Logging |
| **Ollama HTTP Client** | — | Local AI Integration |

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| **React** | 19 | UI Framework |
| **TypeScript** | 6.0 | Type Safety |
| **Vite** | 8.x | Build Tool & Dev Server |
| **Tailwind CSS** | (CDN) | Utility Styling |

### Infrastructure
| Technology | Purpose |
|---|---|
| **PostgreSQL 17** | Primary relational database |
| **Redis** | Cache / Session store |
| **Docker Compose** | Containerized deployment |
| **Ollama + Llama3** | Offline AI engine |

---

## 🚀 Getting Started

### Prerequisites

| Requirement | Version |
|---|---|
| .NET SDK | 8.0+ |
| Node.js | 18+ (v24.x LTS recommended) |
| PostgreSQL | 17 (running on port 5432) |
| Ollama *(optional)* | Latest (for live AI) |

### Method 1: Manual Start (Development)

**Step 1 — Start the Backend API**
```bash
cd "path/to/SmartBusiness"
dotnet run --project src/SmartBusiness.Api/SmartBusiness.Api.csproj
```
> API starts at: **http://localhost:5227**
> Swagger Docs: **http://localhost:5227/swagger**

**Step 2 — Start the Frontend**
```bash
cd src/SmartBusiness.Client
npm install
npm run dev
```
> Frontend starts at: **http://localhost:5173**

### Method 2: Docker Compose (Production-Ready)

```bash
docker-compose up --build
```

This spins up:
- ✅ **PostgreSQL 17** on port `5432`
- ✅ **Redis** on port `6379`
- ✅ **SmartBusiness API** on port `5000`

> **Note:** The API automatically runs EF Core migrations and seeds the database on startup.

---

## 🔑 Default Login Credentials

> ⚠️ Change these before deploying to production!

| Role | Username | Password | Access |
|---|---|---|---|
| **Admin** | `admin` | `Admin@123456` | Full system access |
| **Manager** | `manager` | `Manager@123456` | CRM, Inventory, Dashboard |
| **Accountant** | `accountant` | `Accountant@123456` | Sales, Finance, Dashboard |
| **Employee** | `kasun` | `Employee@123456` | Dashboard, AI Copilot |

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/Auth/login` | Authenticate and get JWT token |
| `POST` | `/api/Auth/register` | Register a new user |
| `GET` | `/api/BusinessData/stats` | Dashboard KPI statistics |
| `GET` | `/api/BusinessData/invoices` | List all invoices |
| `POST` | `/api/BusinessData/invoices` | Create new invoice |
| `GET` | `/api/BusinessData/products` | List all products |
| `POST` | `/api/BusinessData/products` | Add new product |
| `GET` | `/api/BusinessData/employees` | List all employees |
| `POST` | `/api/BusinessData/employees` | Register new employee |
| `GET` | `/api/BusinessData/leads` | List CRM leads |
| `POST` | `/api/BusinessData/leads` | Create new lead |
| `GET` | `/api/BusinessData/expenses` | List all expenses |
| `POST` | `/api/BusinessData/expenses` | Log new expense |

> 📖 Full interactive docs available at **http://localhost:5227/swagger**

---

## 🗄️ Database Schema

Key entities in `SmartBusinessManagementDB`:

| Table | Description |
|---|---|
| `Users` | System users with roles and JWT |
| `RefreshTokens` | JWT refresh token store |
| `Companies` | Company profile with VAT rate |
| `Branches` | Company branches |
| `Employees` | HR employee registry |
| `Attendances` | Daily check-in/out records |
| `LeaveRequests` | Leave application workflow |
| `Customers` | CRM customer database |
| `Leads` | Sales pipeline deals |
| `Products` | Inventory SKU catalog |
| `Warehouses` | Warehouse locations |
| `Invoices` | Sales invoices with VAT |
| `InvoiceItems` | Line items per invoice |
| `Expenses` | Business expense tracker |
| `Documents` | File/document records |
| `AiChatMessages` | AI conversation history |
| `AuditLogs` | Security audit trail |

---

## ⚙️ Configuration

### Database Connection (`appsettings.json`)
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Database=SmartBusinessManagementDB;Username=postgres;Password=postgres"
  }
}
```

### Ollama AI (Optional)
Install Ollama and pull the Llama3 model:
```bash
ollama pull llama3
ollama serve
```
> The AI service connects to `http://localhost:11434` by default.

---

## 🏛️ Project Structure (Detailed)

```
src/
├── SmartBusiness.Api/
│   ├── Controllers/
│   │   ├── AuthController.cs         # Login, Register endpoints
│   │   └── BusinessDataController.cs # ERP data CRUD endpoints
│   ├── Program.cs                    # App entry, DI, middleware setup
│   ├── Dockerfile                    # Docker image build
│   └── appsettings.json
│
├── SmartBusiness.Application/
│   └── DTOs/                         # Request/Response data contracts
│
├── SmartBusiness.Domain/
│   └── Entities/
│       └── Entities.cs               # All domain entities (BaseEntity pattern)
│
├── SmartBusiness.Infrastructure/
│   ├── Persistence/
│   │   ├── SmartBusinessDbContext.cs # EF Core DbContext
│   │   └── DbInitializer.cs          # Auto-migration + seeding
│   └── Services/
│       ├── AuthService.cs            # JWT generation, password hashing
│       └── OllamaAiService.cs        # Ollama/Llama3 HTTP client
│
└── SmartBusiness.Client/             # React + TypeScript SPA
    ├── src/
    │   └── App.tsx                   # Full SPA (1500+ lines, all modules)
    ├── index.html
    ├── vite.config.ts
    └── package.json
```

---

## 🐳 Docker Compose Services

```yaml
services:
  api:       # ASP.NET Core API → port 5000
  postgres:  # PostgreSQL 17 → port 5432
  redis:     # Redis → port 6379
```

---

## 🔐 Security Notes

- Passwords are hashed using **SHA-256**
- JWT tokens expire after **8 hours**
- CORS is configured to `AllowAll` for development — **restrict in production**
- **Never commit** `appsettings.Production.json` or any `.env` files with secrets

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'feat: add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Aathil** — *Full-Stack Developer*
- Email: mohamedaathil84@gmail.com

---

> 🇱🇰 *Built with ❤️ for Sri Lankan enterprises — LKR Edition*
