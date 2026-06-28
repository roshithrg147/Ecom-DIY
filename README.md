# Ecom-DIY Architecture

A high-performance, enterprise-grade e-commerce web application leveraging a microservices architecture.

## Tech Stack
- **Frontend:** Next.js (App Router), Zustand, CSS Modules
- **Backend Microservices:** Node.js, Express, TypeScript (Product Catalog Service)
- **Infrastructure:** Docker Compose (PostgreSQL, Redis, MongoDB, Kafka, Zookeeper)

## Getting Started

### 1. Local Infrastructure
Start the data layer and message brokers using Docker Compose:
```bash
docker compose up -d
```
Before starting the stack, copy `.env.example` to `.env` and set the required database passwords.
This provisions:
- PostgreSQL (Primary DB) on port `5432`
- Redis (Session/Cart cache) on port `6379`
- MongoDB (Reviews) on port `27017`
- Kafka (Message Queue) on port `9092` (with Zookeeper on `2181`)

### 2. Frontend App
Run the Next.js development server:
```bash
cd frontend
npm install
npm run dev
```
Access the application at [http://localhost:3000](http://localhost:3000).

### 3. Product Catalog Service
Run the product microservice:
```bash
cd services/product-catalog
npm install
npm run dev
```
The API runs on [http://localhost:4001/api/products](http://localhost:4001/api/products).

## Architecture Details
This repository uses a polyglot microservices pattern. Currently, the MVP implements the Product Catalog service and the Next.js frontend with full glassmorphic UI design and client-side cart state persistence. Future phases will introduce Order Management (with Sagas), Auth, and Recommendation engines.
