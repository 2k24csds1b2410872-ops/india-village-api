# 🇮🇳 Village API - All India Villages API

A scalable REST API that provides fast and reliable access to Indian geographical data, including **States, Districts, Sub-districts (Tehsils), Villages, and PIN Codes**. The API is designed to simplify address search, autocomplete, and location-based applications.

---

##  Overview

Finding accurate Indian village and administrative location data is often difficult because it is scattered across multiple datasets. This project provides a centralized REST API that allows developers to search and retrieve location information efficiently.
To keep the project lightweight and demonstrate the complete backend architecture, the current version includes data from ** Maharashtra, Punjab, Uttar Pradesh, and Haryana only.**
This is the initial version of the project, and I plan to expand it by adding data for all Indian states in future updates.

The API is suitable for applications that require Indian address validation, location search, autocomplete, government data lookup, logistics, e-commerce, educational portals, and GIS-based systems.

---

#  Features

*  Search villages using keywords
*  Fast autocomplete for location search
*  Retrieve Indian states
*  Access district, sub-district, village, and PIN code data
*  RESTful API architecture
*  PostgreSQL database powered by NeonDB
*  Clean backend architecture using Express.js
*  Interactive API documentation using Swagger
*  API testing using Thunder Client
*  Environment variable support using dotenv
*  Modular and scalable project structure

---

#  Project Architecture

```text
                    Client (React)
                           │
                           ▼
                        Axios
                           │
                    HTTP Requests
                           │
                           ▼
                 Node.js Runtime
                           │
                           ▼
                    Express.js
                           │
        Routes → Middleware → Controllers
                           │
                           ▼
                     Prisma ORM
                           │
                           ▼
             PostgreSQL Database (NeonDB)
                           │
                           ▼
                     JSON Response
```

---

#  Tech Stack

## Backend

* Node.js
* Express.js

## Database

* PostgreSQL (NeonDB)

## ORM

* Prisma ORM

## Frontend

* React
* Vite
* Tailwind CSS
* Axios

## Documentation

* Swagger

## Testing

* Thunder Client

## Environment

* dotenv

---

#  Folder Structure

```text
Village-API/

│── controllers/
│── routes/
│── middleware/
│── prisma/
│── utils/
│── public/
│── docs/
│── .env.example
│── .gitignore
│── package.json
│── README.md
│── server.js
```

---

#  API Endpoints

## Search Villages

```http
GET /v1/search
```

Example

```text
/v1/search?query=Kanpur
```

---

## Autocomplete

```http
GET /v1/autocomplete
```

Example

```text
/v1/autocomplete?query=Kan
```

---

## Get States

```http
GET /v1/states
```

---

#  API Documentation

Swagger documentation is available after running the project.

```text
http://localhost:5000/api-docs
```

The Swagger UI allows developers to:

* View all available endpoints
* Read endpoint descriptions
* Understand request parameters
* Test APIs directly from the browser
* Inspect API responses

---

#  API Testing

The project was tested using **Thunder Client** inside Visual Studio Code.

The following request types were tested:

* GET
* Query Parameters
* Response Validation
* Error Handling

---

#  Installation

Clone the repository

```bash
git clone https://github.com/your-username/village-api.git
```

Move into the project directory

```bash
cd village-api
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
DATABASE_URL=your_database_url
PORT=5000
```

Generate Prisma Client

```bash
npx prisma generate
```

Run database migrations (if applicable)

```bash
npx prisma migrate deploy
```

Start the development server

```bash
npm run dev
```

---

#  Environment Variables

Create a `.env` file in the root directory.

```env
DATABASE_URL=your_database_url
PORT=5000
```

---

#  Use Cases

This API can be integrated into:

* Government portals
* E-commerce applications
* Logistics platforms
* Courier services
* Address verification systems
* GIS applications
* Educational portals
* Village information systems
* Location autocomplete services
* Data analytics dashboards

---

#  Security

* Environment variables managed using dotenv
* Sensitive configuration excluded using `.gitignore`
* Modular backend architecture for maintainability

---

#  Future Enhancements

* Authentication using JWT
* Admin dashboard
* Role-based access control
* Redis caching
* Rate limiting
* Pagination
* Advanced filtering
* API versioning
* Docker support
* CI/CD pipeline
* Deployment on cloud platforms

---

#  Author

**Kajal Dixit**

B.Tech Computer Science (Data Science)

Passionate about Backend Development, Data Science, Machine Learning, and AI.

---

#  If you found this project useful

Please consider giving this repository a ⭐ on GitHub.

It helps support the project and encourages future improvements.
