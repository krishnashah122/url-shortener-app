# Shrinklytics - URL Shortener with Analytics

Shrinklytics is a modern URL shortener application built with Angular 20+ that provides comprehensive URL management and click analytics. The application features a clean, responsive interface with real-time analytics visualization and secure user authentication.

## Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [API Integration](#-api-integration)
- [Authentication Flow](#-authentication-flow)
- [Analytics Features](#-analytics-features)
- [Performance Optimizations](#-performance-optimizations)
- [Configuration](#-configuration)
- [Contributing](#-contributing)
- [License](#-license)
- [Support](#-support)

## Features

### Core Functionality
- **URL Shortening**: Create short, memorable URLs from long links
- **Custom Aliases**: Support for custom URL aliases (optional)
- **Click Analytics**: Real-time tracking and visualization of URL clicks
- **User Dashboard**: Comprehensive dashboard for managing shortened URLs
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### User Management
- **Secure Authentication**: JWT-based authentication system
- **User Registration**: New user account creation
- **Protected Routes**: Route guards ensuring authorized access
- **Session Management**: Automatic token management and refresh

### Analytics & Visualization
- **Click Tracking**: Detailed click analytics for each shortened URL
- **Graph Visualization**: Interactive charts showing click trends over time
- **Date Range Filtering**: Analytics data filtered by custom date ranges
- **Real-time Updates**: Live dashboard updates after URL creation/deletion

### Technical Features
- **Modern Angular**: Built with Angular 20+ and TypeScript
- **Standalone Components**: Latest Angular architecture for better performance
- **Reactive Programming**: RxJS integration for efficient data handling
- **HTTP Interceptors**: Automatic JWT token attachment to requests
- **Error Handling**: Comprehensive error handling and user feedback

## Tech Stack

### Frontend
- **Angular 20.3.2**: Modern Angular framework with standalone components
- **TypeScript 5.9.2**: Type-safe development
- **Angular Material**: UI component library for consistent design
- **Chart.js & ng2-charts**: Data visualization and analytics charts
- **RxJS**: Reactive programming for asynchronous operations
- **CSS3**: Custom utility-first styling approach

### Development Tools
- **Angular CLI 20.3.3**: Development and build tooling
- **Karma & Jasmine**: Unit testing framework
- **Prettier**: Code formatting with Angular-specific configuration

## Project Structure

```
src/
├── app/
│   ├── components/               # Feature-based components
│   │   ├── about-page/          # About page component
│   │   ├── card/                # Reusable card component
│   │   ├── dashboard/           # Dashboard feature
│   │   │   ├── dashboard-layout/    # Main dashboard container
│   │   │   ├── create-new-shorten/  # URL creation modal
│   │   │   ├── shorten-item/        # Individual URL item
│   │   │   ├── shorten-popup/       # URL management popup
│   │   │   ├── shorten-url-list/    # URL list container
│   │   │   └── graph/                # Analytics chart component
│   │   ├── error-page/          # Error handling page
│   │   ├── footer/              # Application footer
│   │   ├── landing-page/        # Home/landing page
│   │   ├── loader/              # Loading spinner component
│   │   ├── login-page/          # User login page
│   │   ├── navbar/              # Navigation header
│   │   ├── register-page/       # User registration page
│   │   ├── shorten-url-page/    # Short URL redirect handler
│   │   └── text-field/          # Reusable form input component
│   ├── guards/                  # Route protection
│   │   ├── auth-guard.ts        # Authentication guard
│   │   └── auth-guard.spec.ts   # Guard tests
│   ├── interceptors/            # HTTP interceptors
│   │   ├── auth-interceptor.ts  # JWT token management
│   │   └── auth-interceptor.spec.ts # Interceptor tests
│   ├── services/                # Business logic services
│   │   ├── api.service.ts       # Base API service
│   │   ├── auth.service.ts      # Authentication service
│   │   └── url-shortener.service.ts # URL management service
│   ├── app.config.ts            # Application configuration
│   ├── app.routes.ts            # Route definitions
│   ├── app.ts                   # Root application component
│   └── environments/            # Environment configurations
├── assets/                      # Static assets and images
└── styles.css                   # Global styles
```

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager
- **Angular CLI** (v20.3.3 or higher)

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd url-shortener-angular
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   
   Update `src/environments/environment.ts`:
   ```typescript
   export const environment = {
     production: false,
     backendUrl: 'http://localhost:8080', // Your backend API URL
     frontendUrl: 'http://localhost:4200'  // Your frontend URL
   };
   ```

   Update `src/environments/environment.prod.ts` for production:
   ```typescript
   export const environment = {
     production: true,
     backendUrl: 'https://your-api-domain.com', // Production backend URL
     frontendUrl: 'https://your-app-domain.com'  // Production frontend URL
   };
   ```

4. **Start the development server**:
   ```bash
   ng serve
   ```

5. **Open your browser** and navigate to `http://localhost:4200`

### Building for Production

```bash
# Build for production
ng build --configuration production

# Serve the built application locally
npx http-server dist/url-shortener-angular -p 4200
```

## 🔌 API Integration

The application expects the following backend API endpoints:

### Authentication Endpoints
- `POST /api/auth/public/login` - User authentication
- `POST /api/auth/public/register` - User registration

### URL Management Endpoints
- `GET /api/url/my-urls` - Retrieve user's shortened URLs
- `POST /api/url/shorten` - Create new shortened URL
  ```json
  {
    "originalUrl": "https://example.com/very/long/url",
    "customAlias": "optional-custom-alias"
  }
  ```
- `DELETE /api/url/:id` - Delete shortened URL
- `GET /api/url/:id` - Get URL details and analytics
- `GET /api/url/analytics/:shortUrl` - Get click analytics for URL
- `GET /api/url/total-clicks` - Get total click analytics with date range
  ```json
  {
    "startDate": "2024-01-01",
    "endDate": "2024-12-31"
  }
  ```

### Response Formats

**Short URL Creation Response:**
```json
{
  "shortUrl": "abc123",
  "originalUrl": "https://example.com/long-url",
  "id": "unique-id",
  "clickCount": 0,
  "createdDate": "2024-01-01T00:00:00Z"
}
```

**Click Analytics Response:**
```json
[
  {
    "clickDate": "2024-01-01",
    "count": 5
  },
  {
    "clickDate": "2024-01-02", 
    "count": 3
  }
]
```

## Authentication Flow

1. **User Registration/Login**: JWT token is received from backend
2. **Token Storage**: Token is stored in localStorage and managed via AuthService
3. **HTTP Interceptor**: Automatically attaches JWT token to authenticated requests
4. **Route Guards**: Protects sensitive routes based on authentication status
5. **Session Management**: Automatic logout on token expiration or manual logout

## Analytics Features

### Dashboard Analytics
- **Click Tracking**: Real-time click counting for each shortened URL
- **Date Range Filtering**: Analytics data filtered by user-selected date ranges
- **Visual Charts**: Interactive bar charts showing click trends
- **Summary Statistics**: Total clicks, active URLs, and performance metrics

### Chart Configuration
- **Chart Type**: Bar charts for daily click analysis
- **Data Source**: ClickData[] array from API
- **Real-time Updates**: Charts update automatically when new data is available
- **Responsive Design**: Charts adapt to different screen sizes

## Performance Optimizations

- **Lazy Loading**: Route-based code splitting for faster initial load
- **Standalone Components**: Reduced bundle size with Angular 20+ features
- **OnPush Change Detection**: Optimized change detection strategy
- **HTTP Caching**: Efficient API request caching
- **Tree Shaking**: Unused code elimination in production builds

## Configuration

### Environment Variables
```typescript
export const environment = {
  production: boolean,
  backendUrl: string,    // Backend API base URL
  frontendUrl: string    // Frontend application URL
};
```

### Angular Configuration
- **Standalone Components**: Enabled for modern Angular architecture
- **Route Configuration**: Lazy-loaded routes for optimal performance
- **HTTP Interceptors**: Global authentication token management
- **Error Handling**: Global error handling and user feedback

## Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines
- Follow Angular style guide and best practices
- Write unit tests for new features
- Update documentation for API changes
- Ensure responsive design compatibility
- Test across different browsers and devices

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- **GitHub Issues**: Open an issue for bugs or feature requests
- **Documentation**: Check the inline code documentation
- **Angular Documentation**: [Angular Official Docs](https://angular.io/docs)

**Built with ❤️ using Angular 20+ and modern web technologies**
