# Student Management System

## Overview

A Full Stack Student Management System built using React, Node.js, Express.js, and PostgreSQL.

## Features

* Add Student
* View Students
* Update Student
* Delete Student
* Add Marks
* Pagination
* PostgreSQL Database Integration

## Tech Stack

### Frontend

* React.js
* Axios
* CSS

### Backend

* Node.js
* Express.js

### Database

* PostgreSQL

## Installation

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

### Students

POST /students

GET /students

GET /students/:id

PUT /students/:id

DELETE /students/:id

### Marks

POST /students/:id/marks

### Pagination

GET /students?page=1&limit=5

## Author

Ketan Choraghe
