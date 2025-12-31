# URL Shortener - A Full-Stack URL Management Application

A comprehensive full-stack URL shortener application that allows users to create, manage, and track shortened URLs with detailed analytics. The platform features a modern Angular frontend for user interaction and a robust Spring Boot backend providing RESTful APIs for URL management, user authentication, and click tracking.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Security](#security)
- [Docker](#docker)
- [Project Structure](#project-structure)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## Overview

The URL Shortener is a complete solution for URL management and tracking, consisting of:

- **Backend**: Spring Boot application providing REST APIs for user management, URL shortening, and analytics
- **Frontend**: Angular single-page application offering intuitive interfaces for URL management and analytics

The application supports secure authentication with JWT tokens and provides comprehensive click tracking and analytics.

## Features

### For Authenticated Users
- **Create Short URLs**: Generate short, memorable URLs for long web addresses
- **URL Management**: View, edit, and delete your created short URLs
- **Click Analytics**: Track clicks with detailed analytics including date ranges
- **User Dashboard**: Comprehensive dashboard showing total clicks and performance metrics
- **Secure Authentication**: JWT-based authentication with secure login/logout

### Analytics Features
- **Click Tracking**: Real-time tracking of URL clicks
- **Date Range Analytics**: Filter click data by custom date ranges
- **Daily Statistics**: View daily click counts with trend analysis
- **URL Performance**: Monitor which URLs perform best
- **User Metrics**: Comprehensive statistics for individual users

### General Features
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Secure Authentication**: JWT-based authentication with Spring Security
- **Modern UI**: Clean, professional styling with Angular components
- **Real-time Updates**: Dynamic content loading and updates
- **CORS Support**: Configured for seamless frontend-backend integration
- **PostgreSQL Database**: Robust data persistence with JPA/Hibernate

## Tech Stack

### Backend
- **Framework:** Spring Boot 3.4.0
- **Language:** Java 21
- **Database:** PostgreSQL
- **Security:** Spring Security, JWT (JJWT 0.12.6)
- **ORM:** Spring Data JPA / Hibernate
- **Build Tool:** Maven
- **Containerization:** Docker
- **Other:** Lombok, RESTful API Design

### Frontend
- **Framework**: Angular
- **Language**: TypeScript
- **Styling**: CSS with responsive design
- **HTTP Client**: Angular HttpClient with interceptors
- **Forms**: Reactive Forms for robust form handling
- **Routing**: Angular Router for SPA navigation
- **Build Tool**: Angular CLI
- **Authentication**: JWT token management with interceptors

## Prerequisites

Before running this project, make sure you have the following installed:

- **Java 21 or higher** (for backend)
- **Maven 3.6+** (for backend)
- **Node.js (v18 or higher)** (for frontend)
- **npm** (comes with Node.js)
- **Angular CLI** (`npm install -g @angular/cli`)
- **PostgreSQL database**
- **Docker** (optional, for containerized deployment)

## Installation

### Backend Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd url-shortener/url-shortener-sb
   ```

2. **Install dependencies:**
   ```bash
   mvn clean install
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd ../url-shortener-angular
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## Configuration

### Backend Configuration

Update `url-shortener-sb/src/main/resources/application.properties`:

```properties
spring.application.name=url-shortener

# Database Configuration
spring.datasource.url=jdbc:postgresql://localhost:5432/url_shortener_db
spring.datasource.username=postgres
spring.datasource.password=your_password
spring.datasource.driver-class-name=org.postgresql.Driver

# Frontend URL for CORS
frontend.url=http://localhost:4200

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

# JWT Configuration
jwt.expiration = 3600000
jwt.secret = "your-super-secret-jwt-key-for-url-shortener-app"

# Server Configuration
server.port=8080
server.servlet.context-path=/api
```

### Frontend Configuration

The frontend uses environment-specific configurations. Key settings include:

- `apiBaseUrl`: Backend API endpoint 
  - Development: `http://localhost:8080/api`
  - Production: `https://your-domain.com/api`
- Authentication tokens are managed through HTTP-only cookies
- JWT interceptor for automatic token attachment

For local development, the default `environment.ts`:

```typescript
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8080/api',
};
```

## Running the Application

### Running Backend

#### Using Maven
```bash
cd url-shortener-sb
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`.

#### Using Docker

1. **Build the Docker image:**
   ```bash
   docker build -t url-shortener .
   ```

2. **Run the container:**
   ```bash
   docker run -p 8080:8080 url-shortener
   ```

### Running Frontend

#### Development Server
```bash
cd url-shortener-angular
ng serve
```

Or use the npm script:
```bash
npm start
```

The frontend will be available at `http://localhost:4200/`. The app will automatically reload when you make changes.

### Running Full Stack Locally

1. Start the backend (as above)
2. Start the frontend (as above)
3. Access the application at `http://localhost:4200/`

Ensure PostgreSQL is running and configured properly for the backend.

## API Documentation

### Authentication Endpoints

- **POST** `/api/auth/register` - Register a new user
  - Body: `RegisterRequest` (username, password, email)
  - Returns: User registration confirmation

- **POST** `/api/auth/login` - User login
  - Body: `LoginRequest` (username, password)
  - Returns: JWT token and user details

### URL Management Endpoints

- **POST** `/api/url/shorten` - Create short URL (USER only)
  - Body: `{ "originalUrl": "https://example.com/very/long/url" }`
  - Returns: `UrlMappingDTO` with short code and analytics

- **GET** `/api/url/my-urls` - Get user's URLs (USER only)
  - Returns: List of `UrlMappingDTO` for authenticated user

- **DELETE** `/api/url/{shortUrl}` - Delete short URL (USER only)
  - Returns: 204 No Content on success, 404 if not found

### Analytics Endpoints

- **GET** `/api/url/analytics/{shortUrl}` - Get URL analytics (USER only)
  - Query Parameters: `startDate`, `endDate` (ISO format)
  - Returns: List of `ClickEventDTO` with click details

- **GET** `/api/url/total-clicks` - Get user's total clicks (USER only)
  - Query Parameters: `startDate`, `endDate` (ISO format)
  - Returns: Map of dates to click counts

### Redirect Endpoint

- **GET** `/{shortUrl}` - Redirect to original URL
  - Returns: HTTP redirect to original URL
  - Records click event for analytics

## Security

- **JWT Authentication:** Bearer token required for protected endpoints
- **Spring Security:** Comprehensive security configuration
- **Password Encoding:** DelegatingPasswordEncoder for secure password storage
- **CORS:** Configured for Angular frontend at `http://localhost:4200`
- **Role-based Access:** USER role required for URL management
- **Input Validation:** Request validation and sanitization
- **SQL Injection Protection:** JPA/Hibernate parameter binding

## Docker

The application includes a multi-stage Dockerfile:

- **Build Stage:** Uses Eclipse Temurin JDK 23 to build the JAR
- **Runtime Stage:** Uses Eclipse Temurin JRE 23 for running the application
- **Port:** Exposes 8080

## Project Structure

```
url-shortener-project/
├── url-shortener-sb/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/url/shortener/
│   │   │   │   ├── UrlShortenerSbApplication.java
│   │   │   │   ├── controller/
│   │   │   │   │   ├── AuthController.java
│   │   │   │   │   ├── UrlMappingController.java
│   │   │   │   │   └── RedirectController.java
│   │   │   │   ├── dto/
│   │   │   │   │   ├── UrlMappingDTO.java
│   │   │   │   │   ├── ClickEventDTO.java
│   │   │   │   │   ├── LoginRequest.java
│   │   │   │   │   └── RegisterRequest.java
│   │   │   │   ├── model/
│   │   │   │   │   ├── User.java
│   │   │   │   │   ├── UrlMapping.java
│   │   │   │   │   └── ClickEvent.java
│   │   │   │   ├── repository/
│   │   │   │   │   ├── UserRepository.java
│   │   │   │   │   ├── UrlMappingRepository.java
│   │   │   │   │   └── ClickEventRepository.java
│   │   │   │   ├── security/
│   │   │   │   │   ├── WebSecurityConfig.java
│   │   │   │   │   └── jwt/
│   │   │   │   │       ├── JwtUtils.java
│   │   │   │   │       └── JwtAuthenticationFilter.java
│   │   │   │   ├── service/
│   │   │   │   │   ├── UrlMappingService.java
│   │   │   │   │   ├── UserService.java
│   │   │   │   │   └── UserDetailsServiceImpl.java
│   │   │   └── resources/
│   │   │       ├── application.properties
│   │   └── test/
│   ├── Dockerfile
│   ├── pom.xml
│   └── README.md
├── url-shortener-angular/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── navbar/
│   │   │   │   ├── card/
│   │   │   │   ├── dashboard/
│   │   │   │   │   ├── shorten-url-list/
│   │   │   │   │   ├── create-new-shorten/
│   │   │   │   │   ├── shorten-popup/
│   │   │   │   │   ├── graph/
│   │   │   │   │   └── shorten-item/
│   │   │   │   ├── login-page/
│   │   │   │   ├── register-page/
│   │   │   │   ├── landing-page/
│   │   │   │   ├── about-page/
│   │   │   │   └── error-page/
│   │   │   ├── services/
│   │   │   │   ├── api.ts
│   │   │   │   ├── auth.ts
│   │   │   │   └── url-shortener.ts
│   │   │   ├── guards/
│   │   │   │   └── auth-guard.ts
│   │   │   ├── interceptors/
│   │   │   │   └── auth-interceptor.ts
│   │   │   ├── app.routes.ts
│   │   │   └── app.ts
│   │   ├── environments/
│   │   │   ├── environment.ts
│   │   │   └── environment.prod.ts
│   │   └── styles.css
│   ├── angular.json
│   ├── package.json
│   └── README.md
└── README.md (this file)
```

## Deployment

### Backend Deployment
The backend can be deployed on cloud platforms like:
- **Render**: Automatic deployments from Git
- **Heroku**: Using Maven buildpack
- **AWS**: Using Elastic Beanstalk or ECS
- **DigitalOcean**: Using App Platform

Ensure environment variables are set for database connection and JWT secret.

### Frontend Deployment
The frontend can be deployed on:
- **Vercel**: Optimized for Angular applications
- **Netlify**: Static site hosting with CI/CD
- **AWS S3 + CloudFront**: Scalable static hosting
- **GitHub Pages**: For open-source projects

## Key Features Implementation

### URL Shortening Algorithm
- Base62 encoding for short code generation
- Collision detection and resolution
- Unique short code validation

### Analytics System
- Real-time click tracking
- IP address and user agent logging
- Date-based analytics with filtering
- Aggregated statistics for performance monitoring

### Security Measures
- JWT token expiration and refresh
- CORS configuration for cross-origin requests
- Input validation and sanitization
- SQL injection prevention through parameterized queries

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow Spring Boot best practices
- Use meaningful commit messages
- Write unit tests for new features
- Follow Angular style guide
- Ensure code passes all tests before submitting PR

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue on GitHub
- Check the documentation
- Review existing issues and discussions

Built with ❤️ using Spring Boot and Angular
