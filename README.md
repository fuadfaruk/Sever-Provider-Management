# Service Provider Management System

> A professional, full-stack enterprise application designed to streamline service business operations, from client management to performance reporting.

## 📖 Project Overview

The **Service Provider Management System** is a robust SaaS-style platform built to help organizations manage their core operational entities. It facilitates the seamless coordination of service providers, clients, and appointments, while providing detailed logs and reports for business insights.

This project demonstrates a modern micro-monolith architecture, utilizing a **Spring Boot** backend for reliable business logic and data processing, coupled with a **Next.js** frontend for a high-performance, responsive user interface.

## ✨ Key Features

### 🔐 Security & Authentication
- **Secure Login/Registration:** Fully implemented JWT (JSON Web Token) authentication flow.
- **Role-Based Access Control (RBAC):** Granular permissions separating Administrators from standard Service Providers and Clients.
- **Spring Security Integration:** Industry-standard security configuration.

### 👥 User & Entity Management
- **Client Management:** Centralized database to create, read, update, and archive client profiles.
- **Service Provider Hub:** Onboarding and management tools for service staff.
- **User Administration:** Comprehensive user controls for system admins.

### 📅 Operations & Scheduling
- **Appointment System:** Flexible scheduling engine connecting Clients with Service Providers.
- **Service Logging:** Digital logbooks for tracking daily service activities and status updates.
- **Real-time Updates:** (Planned) Instant status changes for appointment lifecycles.

### 📊 Reporting & Analytics
- **Dynamic Reports:** Generate detailed summaries of service activities.
- **Data Export:** Capability to export logs and reports for external analysis.

## 🛠️ Technology Stack

### Backend (Server-Side)
- **Language:** Java 17
- **Framework:** Spring Boot 3
- **Security:** Spring Security 6, JWT
- **Database:** MySQL
- **ORM:** Hibernate / Spring Data JPA
- **Build Tool:** Maven

### Frontend (Client-Side)
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Components:** React Server Components (RSC)
- **Icons:** Lucide React

## 🚀 Getting Started

### Prerequisites
- **Java 17+** (Required for Spring Boot 3)
- **Node.js 18+**
- **MySQL** Database installed and running

### Installation Steps

#### 1. Backend Setup
Navigate to the backend directory and configure your database settings in `src/main/resources/application.properties`.

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

#### 2. Frontend Setup
Navigate to the frontend directory to install dependencies and start the development server.

```bash
cd frontend
npm install
npm run dev
```

The application should now be accessible at `http://localhost:3000`.

## 📸 Screenshots
*(Add your screenshots here)*

---
*Built with ❤️ by [Fuad Faruk](https://github.com/fuadfaruk)*
