# 📝 Todo App (NestJS + MySQL)

A simple **Todo Management Application** built with **NestJS**, **TypeORM**, and **MySQL**.  
Supports Docker for easy setup and deployment.

---

## 🚀 Features
- ✅ NestJS + TypeORM backend
- ✅ MySQL database (local)
- ✅ Migration support
- ✅ Environment variables configuration

Run Locally (without Docker)
## Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd to-do-app-backend 

### 2. Install dependencies

```bash
npm install 

### 3. Create a .env file and set you pass local database

```env
      APP_PORT=3000
      JWT_SECRET=
      DB_HOST=localhost
      DB_PORT=3306
      DB_USERNAME=root
      DB_PASSWORD= (local mysql database password)
      DB_DATABASE=todo_app

### 4. open mysql database server and create database

``` CREATE DATABASE todo_app

### 5. migration database to create table

```bash
   npm run migration:run

### 6. Run the development server

```bash
 npm run  build
 npm run  start 
