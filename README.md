# API Gateway - Production Ready Microservices Gateway

A production-ready API Gateway built with Node.js, Express, and ES6 modules for handling microservices communication, authentication, rate limiting, and more.

## 🚀 Features

- **ES6 Modules**: Modern JavaScript with import/export syntax
- **Authentication & Authorization**: JWT-based auth with role-based access control
- **Rate Limiting**: Redis-based distributed rate limiting
- **Request/Response Logging**: Comprehensive logging with Winston
- **Health Checks**: Kubernetes-ready health endpoints
- **Security**: Helmet, CORS, input validation
- **Service Discovery**: Automatic routing to microservices
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Compression**: Response compression for better performance
- **Docker Support**: Production-ready Docker configuration

## 📋 Prerequisites

- Node.js 16+ 
- Redis (for rate limiting)
- Docker & Docker Compose (optional)

## 🛠️ Installation

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd api-gateway
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start Redis** (required for rate limiting)
   ```bash
   # Using Docker
   docker run -d -p 6379:6379 redis:7-alpine
   
   # Or install Redis locally
   ```

5. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

### Docker Deployment

1. **Build and run with Docker Compose**
   ```bash
   docker-compose up -d
   ```

2. **Or build manually**
   ```bash
   docker build -t api-gateway .
   docker run -p 3000:3000 api-gateway
   ```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment (development/production) | `development` |
| `PORT` | Server port | `3000` |
| `HOST` | Server host | `0.0.0.0` |
| `JWT_SECRET` | JWT signing secret | Required |
| `JWT_EXPIRES_IN` | JWT expiration time | `24h` |
| `REDIS_HOST` | Redis host | `localhost` |
| `REDIS_PORT` | Redis port | `6379` |
| `REDIS_PASSWORD` | Redis password | Empty |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window | `900000` (15min) |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | `100` |
| `USER_SERVICE_URL` | User service URL | `http://localhost:3001` |
| `AUTH_SERVICE_URL` | Auth service URL | `http://localhost:3002` |
| `PRODUCT_SERVICE_URL` | Product service URL | `http://localhost:3003` |
| `ORDER_SERVICE_URL` | Order service URL | `http://localhost:3004` |
| `NOTIFICATION_SERVICE_URL` | Notification service URL | `http://localhost:3005` |

## 📚 API Documentation

### Authentication Endpoints

#### POST `/api/auth/login`
Login with email and password.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "jwt_token_here",
    "refreshToken": "refresh_token_here",
    "user": {
      "id": "user_id",
      "email": "user@example.com",
      "name": "User Name",
      "role": "user"
    }
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

#### POST `/api/auth/register`
Register a new user.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "User Name"
}
```

#### POST `/api/auth/refresh`
Refresh access token.

**Request:**
```json
{
  "refreshToken": "refresh_token_here"
}
```

#### POST `/api/auth/logout`
Logout user.

**Request:**
```json
{
  "refreshToken": "refresh_token_here"
}
```

#### GET `/api/auth/verify`
Verify access token.

**Headers:**
```
Authorization: Bearer <access_token>
```

### User Management Endpoints

#### GET `/api/users`
Get all users (admin only).

**Headers:**
```
Authorization: Bearer <access_token>
```

#### GET `/api/users/:id`
Get user by ID.

#### PUT `/api/users/:id`
Update user.

#### DELETE `/api/users/:id`
Delete user (admin only).

#### GET `/api/users/profile/me`
Get current user profile.

#### PUT `/api/users/profile/me`
Update current user profile.

### Product Management Endpoints

#### GET `/api/products`
Get all products.

**Query Parameters:**
- `page`: Page number
- `limit`: Items per page
- `search`: Search term
- `category`: Filter by category
- `sort`: Sort order
- `minPrice`: Minimum price
- `maxPrice`: Maximum price

#### GET `/api/products/:id`
Get product by ID.

#### POST `/api/products`
Create product (admin only).

#### PUT `/api/products/:id`
Update product (admin only).

#### DELETE `/api/products/:id`
Delete product (admin only).

#### GET `/api/products/categories/list`
Get product categories.

### Order Management Endpoints

#### GET `/api/orders`
Get all orders.

#### GET `/api/orders/:id`
Get order by ID.

#### POST `/api/orders`
Create order.

**Request:**
```json
{
  "items": [
    {
      "productId": "product_id",
      "quantity": 2
    }
  ],
  "shippingAddress": {
    "street": "123 Main St",
    "city": "City",
    "state": "State",
    "zipCode": "12345",
    "country": "Country"
  }
}
```

#### PATCH `/api/orders/:id/status`
Update order status (admin only).

#### POST `/api/orders/:id/cancel`
Cancel order.

#### GET `/api/orders/stats/overview`
Get order statistics (admin only).

### Health Check Endpoints

#### GET `/health`
Basic health check.

#### GET `/health/detailed`
Detailed health check with microservices status.

#### GET `/health/ready`
Readiness probe.

#### GET `/health/live`
Liveness probe.

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Role-based Authorization**: Admin and user roles
- **Rate Limiting**: Redis-based distributed rate limiting
- **Input Validation**: Request validation with express-validator
- **CORS Protection**: Configurable CORS settings
- **Helmet Security**: Security headers
- **Request Logging**: Comprehensive request/response logging

## 📊 Monitoring & Logging

### Log Levels
- `error`: Errors and exceptions
- `warn`: Warning messages
- `info`: General information
- `http`: HTTP requests
- `debug`: Debug information (development only)

### Log Files
- `logs/combined.log`: All logs
- `logs/error.log`: Error logs only

### Health Checks
- Basic health check: `/health`
- Detailed health check: `/health/detailed`
- Kubernetes readiness: `/health/ready`
- Kubernetes liveness: `/health/live`

## 🐳 Docker Deployment

### Production Dockerfile
The Dockerfile includes:
- Multi-stage build for smaller image size
- Non-root user for security
- Health checks
- Alpine Linux base image

### Docker Compose
Includes:
- API Gateway service
- Redis for rate limiting
- Example microservices (commented)
- MongoDB (commented)

## 🚀 Production Deployment

### Environment Setup
1. Set `NODE_ENV=production`
2. Configure all environment variables
3. Use strong JWT secrets
4. Enable all security features

### Security Checklist
- [ ] Change default JWT secret
- [ ] Configure CORS origins
- [ ] Set up SSL/TLS
- [ ] Configure rate limiting
- [ ] Set up monitoring
- [ ] Configure logging
- [ ] Set up health checks

### Performance Optimization
- Enable compression
- Configure Redis for caching
- Set up load balancing
- Monitor memory usage
- Configure proper timeouts

## 🧪 Testing

```bash
# Run tests
npm test

# Run linting
npm run lint

# Fix linting issues
npm run lint:fix
```

## 📝 Development

### Project Structure
```
src/
├── middleware/          # Express middleware
│   ├── authMiddleware.js
│   ├── errorHandler.js
│   ├── notFoundHandler.js
│   ├── rateLimiter.js
│   └── requestLogger.js
├── routes/             # API routes
│   ├── auth.js
│   ├── health.js
│   ├── orders.js
│   ├── products.js
│   └── users.js
├── utils/              # Utility functions
│   ├── logger.js
│   └── serviceProxy.js
└── server.js           # Main server file
```

### Adding New Routes
1. Create route file in `src/routes/`
2. Import in `src/server.js`
3. Add middleware as needed
4. Update documentation

### Adding New Services
1. Add service URL to environment variables
2. Update `src/utils/serviceProxy.js`
3. Create corresponding routes
4. Update health checks

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the logs for debugging

---

**Note**: This API Gateway is designed to work with microservices architecture. Make sure your microservices are properly configured and running before using the gateway. 