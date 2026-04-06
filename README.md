# Finance Backend API 🚀

## Overview
A backend system for managing financial records with role-based access control and analytics.

## Features
- JWT Authentication
- Role-Based Access Control (RBAC)
- Financial Records CRUD
- Dashboard Summary API
- Modular Architecture (Controllers, Routes)
- Swagger API Docs

## Tech Stack
- Node.js
- Express
- SQLite

## How to Run
npm install
node index.js

## API Endpoints
- POST /login → Get token
- POST /users → Create user (Admin only)
- GET /users → View users (Admin only)
- POST /records → Create record (Admin only)
- GET /records → View records (Analyst/Admin)
- GET /summary → Dashboard analytics

## API Docs
http://localhost:3000/docs

## Roles
- Admin → Full access
- Analyst → View records
- Viewer → View summary
