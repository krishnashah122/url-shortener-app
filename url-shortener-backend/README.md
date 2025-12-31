# URL Shortener Backend

A comprehensive Spring Boot-based backend application for URL shortening service. This application provides RESTful APIs for user authentication, URL shortening, analytics tracking, and role-based access control.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Security](#security)
- [Testing](#testing)
- [Docker](#docker)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

## Features

- **User Authentication & Authorization**
  - JWT-based authentication
  - Role-based access control (USER)
  - Secure password encoding with BCrypt
  - Stateless session management

- **URL Management**
  - Create short URLs for long links
  - View user's shortened URLs
  - Delete short URLs
  - Automatic redirect handling with click tracking

- **Analytics & Tracking**
  - Real-time click counting
  - Date-based analytics with start/end date ranges
  - User-specific analytics dashboard
  - Click event logging and aggregation

- **Security Features**
  - CORS configuration for frontend integration
  - Method-level security with @PreAuthorize
  - JWT authentication filter
  - CSRF protection (disabled for API endpoints)

- **Data Management**
  - PostgreSQL database integration
  - JPA/Hibernate ORM
  - Custom DTO mapping
  - Exception handling with global exception handler

## Tech Stack

- **Framework:** Spring Boot 3.4.0
- **Language:** Java 21
- **Database:** PostgreSQL
- **Security:** Spring Security, JWT (JJWT 0.12.6)
- **ORM:** Spring Data JPA / Hibernate
- **Build Tool:** Maven
- **Containerization:** Docker
- **Other:** Lombok, Spring Boot Starter Data JPA

## Prerequisites

- Java 21 or higher
- Maven 3.6+
- PostgreSQL database
- Docker (optional, for containerized deployment)

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd url-shortener-project-main/url-shortener-sb
   ```

2. **Install dependencies:**
   ```bash
   ./mvnw clean install
   ```

## Configuration

### Database Configuration

Update `src/main/resources/application.properties`:

```properties
spring.application.name=url-shortener-sb

spring.datasource.url=${DATABASE_URL:jdbc:postgresql://localhost:5432/URL-Shortner}
spring.datasource.username=${DATABASE_USERNAME:postgres}
spring.datasource.password=${DATABASE_PASSWORD:0000}
spring.jpa.hibernate.ddl-auto=update
#spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=${DATABASE_DIALECT:org.hibernate.dialect.PostgreSQLDialect}

jwt.secret=${JWT_SECRET:JWTSECRETKEYASDFGHJKLQWERTYUIOPZXCVBNMASDFGHJKL}
jwt.expiration=172800000

frontend.url=${FRONTEND_URL:http://localhost:4200}
```

## Running the Application

### Using Maven

```bash
./mvnw spring-boot:run
```

The application will start on `http://localhost:8080`.

### Using Docker

1. **Build the Docker image:**
   ```bash
   docker build -t url-shortener .
   ```

2. **Run the container:**
   ```bash
   docker run -p 8080:8080 url-shortener
   ```

## API Documentation

### Authentication Endpoints

- **POST** `/api/auth/public/register` - Register a new user
  - Body: `RegisterRequest` (username, password, email)
  - Response: Success message

- **POST** `/api/auth/public/login` - User login
  - Body: `LoginRequest` (username, password)
  - Returns: JWT token in `JwtAuthenticationResponse`

### URL Management Endpoints

- **POST** `/api/url/shorten` - Create short URL
  - Body: `{"originalUrl": "https://example.com"}`
  - Requires: USER role
  - Response: `UrlMappingDTO`

- **GET** `/api/url/my-urls` - Get user's URLs
  - Requires: USER role
  - Response: List of `UrlMappingDTO`

- **DELETE** `/api/url/{shortUrl}` - Delete short URL
  - Requires: USER role
  - Response: Success (204 No Content)

### Analytics Endpoints

- **GET** `/api/url/analytics/{shortUrl}` - Get URL analytics
  - Query: `?startDate=2024-01-01&endDate=2024-12-31`
  - Requires: USER role
  - Response: List of `ClickEventDTO`

- **GET** `/api/url/total-clicks` - Get total clicks by date range
  - Query: `?startDate=2024-01-01&endDate=2024-12-31`
  - Requires: USER role
  - Response: Map of dates to click counts

### Redirect Endpoint

- **GET** `/{shortUrl}` - Redirect to original URL
  - Public endpoint
  - Response: HTTP 302 redirect

### Utility Endpoints

- **GET** `/` or `/api` - Home endpoint
- **GET** `/actuator/health` - Health check (if enabled)

## Security

- **JWT Authentication:** Bearer token required for protected endpoints
- **Roles and Permissions:**
  - USER: Can create, view, delete own URLs, view analytics
- **CORS:** Configured for frontend integration
- **Password Encoding:** BCryptPasswordEncoder
- **CSRF Protection:** Disabled for REST API endpoints

## Testing

Run tests using Maven:

```bash
./mvnw test
```

Current tests include basic application context loading tests.

## Docker

The application includes a multi-stage Dockerfile:

- **Build Stage:** Uses Eclipse Temurin JDK 23 to build the JAR
- **Runtime Stage:** Uses Eclipse Temurin JRE 23 for running the application
- **Port:** Exposes 8080

### Docker Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection URL | `jdbc:postgresql://localhost:5432/URL-Shortner` |
| `DATABASE_USERNAME` | Database username | `postgres` |
| `DATABASE_PASSWORD` | Database password | `0000` |
| `DATABASE_DIALECT` | Hibernate dialect | `org.hibernate.dialect.PostgreSQLDialect` |
| `JWT_SECRET` | JWT signing secret | `JWTSECRETKEYASDFGHJKLQWERTYUIOPZXCVBNMASDFGHJKL` |
| `JWT_EXPIRATION` | Token expiration (ms) | `172800000` |
| `FRONTEND_URL` | CORS allowed frontend URL | `http://localhost:4200` |

## Project Structure

```
src/
├── main/
│   ├── java/com/url/shortener/
│   │   ├── UrlShortenerSbApplication.java
│   │   ├── controller/
│   │   │   ├── AuthController.java
│   │   │   ├── UrlMappingController.java
│   │   │   └── RedirectController.java
│   │   ├── dto/
│   │   │   ├── ClickEventDTO.java
│   │   │   ├── LoginRequest.java
│   │   │   ├── RegisterRequest.java
│   │   │   └── UrlMappingDTO.java
│   │   ├── models/
│   │   │   ├── ClickEvent.java
│   │   │   ├── UrlMapping.java
│   │   │   └── User.java
│   │   ├── repository/
│   │   │   ├── ClickEventRepository.java
│   │   │   ├── UrlMappingRepository.java
│   │   │   └── UserRepository.java
│   │   ├── security/
│   │   │   ├── WebConfig.java
│   │   │   ├── WebSecurityConfig.java
│   │   │   └── jwt/
│   │   │       ├── JwtAuthenticationFilter.java
│   │   │       ├── JwtAuthenticationResponse.java
│   │   │       └── JwtUtils.java
│   │   └── service/
│   │       ├── UrlMappingService.java
│   │       ├── UserDetailsImpl.java
│   │       ├── UserDetailsServiceImpl.java
│   │       └── UserService.java
│   └── resources/
│       └── application.properties
├── test/
│   └── java/com/url/shortener/
│       └── UrlShortenerSbApplicationTests.java
├── target/
├── Dockerfile
└── pom.xml
```

## Deployment to Render

1. **Database Setup**: Create PostgreSQL database on Render
2. **Environment Variables**: Configure all necessary variables in Render dashboard
3. **Docker**: Use the included Dockerfile for deployment
4. **Build Command**: `java -jar /app/app.jar`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
