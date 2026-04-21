# School Management API - Complete Setup Guide

## Project Overview

This is a complete Node.js REST API application for managing school data. It includes:

✅ **Add School API** - Create new school records with full validation
✅ **List Schools API** - Retrieve schools sorted by proximity to user location
✅ **Distance Calculation** - Haversine formula for accurate geographical distance
✅ **Comprehensive Validation** - Input validation for all parameters
✅ **Error Handling** - Proper error responses and logging
✅ **Postman Collection** - Ready-to-use API testing collection

---

## Prerequisites

Before starting, ensure you have:

1. **Node.js** (v14 or higher) - Download from https://nodejs.org/
2. **MySQL** (v5.7 or higher) - Download from https://www.mysql.com/
3. **npm** (comes with Node.js)
4. **Postman** (optional, for API testing) - Download from https://www.postman.com/

---

## Step-by-Step Setup

### Step 1: Install Node.js Dependencies

```bash
cd "path/to/school-management-api"
npm install
```

This will install:

- express: Web framework
- mysql2: MySQL database driver
- body-parser: JSON request parser
- dotenv: Environment variable loader
- nodemon: Auto-restart on changes (dev only)

### Step 2: Create MySQL Database

#### Option A: Using MySQL Command Line

```bash
# Connect to MySQL
mysql -u root -p

# Then paste the contents of schema.sql:
```

```sql
-- Create database
CREATE DATABASE IF NOT EXISTS school_management;

USE school_management;

-- Create schools table
CREATE TABLE IF NOT EXISTS schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  address VARCHAR(500) NOT NULL,
  latitude FLOAT NOT NULL,
  longitude FLOAT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create index on latitude and longitude for better query performance
CREATE INDEX idx_location ON schools(latitude, longitude);

-- Insert sample data (optional)
INSERT INTO schools (name, address, latitude, longitude) VALUES
('Green Valley High School', '123 Main Street, City A', 40.7128, -74.0060),
('Sunshine Academy', '456 Oak Avenue, City B', 34.0522, -118.2437),
('Riverside Public School', '789 River Road, City C', 41.8781, -87.6298);
```

#### Option B: Using MySQL Workbench

1. Open MySQL Workbench
2. Create a new connection if needed
3. Open File → Open SQL Script → Select `schema.sql`
4. Execute the script

### Step 3: Configure Environment Variables

1. Create `.env` file by copying `.env.example`:

   ```bash
   cp .env.example .env
   ```

2. Edit `.env` with your database credentials:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=school_management
   PORT=3000
   NODE_ENV=development
   ```

### Step 4: Start the Server

**Development Mode (with auto-reload):**

```bash
npm run dev
```

**Production Mode:**

```bash
npm start
```

Expected output:

```
Database connected successfully
Server is running on port 3000
```

### Step 5: Test the APIs

#### Using Postman (Recommended)

1. Open Postman
2. Click "Import" → Select `School_Management_API.postman_collection.json`
3. The collection will load all endpoints with sample requests
4. Click any request and click "Send" to test

#### Using cURL

**Test Health Check:**

```bash
curl http://localhost:3000/health
```

**Add a School:**

```bash
curl -X POST http://localhost:3000/api/addSchool \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test School",
    "address": "123 Main Street",
    "latitude": 40.7128,
    "longitude": -74.0060
  }'
```

**List Schools by Proximity:**

```bash
curl "http://localhost:3000/api/listSchools?latitude=40.7128&longitude=-74.0060"
```

---

## API Documentation

### 1. Health Check

- **URL**: `GET /health`
- **Response**:
  ```json
  { "message": "Server is running" }
  ```

### 2. Add School API

- **URL**: `POST /api/addSchool`
- **Content-Type**: `application/json`
- **Request Body**:
  ```json
  {
    "name": "School Name",
    "address": "123 Main Street, City",
    "latitude": 40.7128,
    "longitude": -74.006
  }
  ```
- **Validation Rules**:
  - `name`: Required, non-empty string
  - `address`: Required, non-empty string
  - `latitude`: Required, number between -90 and 90
  - `longitude`: Required, number between -180 and 180

- **Success Response (201)**:

  ```json
  {
    "success": true,
    "message": "School added successfully",
    "data": {
      "id": 1,
      "name": "School Name",
      "address": "123 Main Street, City",
      "latitude": 40.7128,
      "longitude": -74.006
    }
  }
  ```

- **Error Response (400)**:
  ```json
  {
    "success": false,
    "message": "Validation failed",
    "errors": ["Name is required and must be a non-empty string"]
  }
  ```

### 3. List Schools API

- **URL**: `GET /api/listSchools?latitude=<latitude>&longitude=<longitude>`
- **Query Parameters**:
  - `latitude`: User's latitude (required, -90 to 90)
  - `longitude`: User's longitude (required, -180 to 180)

- **Example**: `GET /api/listSchools?latitude=40.7128&longitude=-74.0060`

- **Success Response (200)**:

  ```json
  {
    "success": true,
    "message": "Schools retrieved and sorted by proximity",
    "data": {
      "userLocation": {
        "latitude": 40.7128,
        "longitude": -74.006
      },
      "count": 3,
      "schools": [
        {
          "id": 1,
          "name": "Green Valley High School",
          "address": "123 Main Street, City A",
          "latitude": 40.7128,
          "longitude": -74.006,
          "distance": 0
        },
        {
          "id": 2,
          "name": "Sunshine Academy",
          "address": "456 Oak Avenue, City B",
          "latitude": 34.0522,
          "longitude": -118.2437,
          "distance": 3944.76
        }
      ]
    }
  }
  ```

- **Error Response (400)**:
  ```json
  {
    "success": false,
    "message": "Validation failed",
    "errors": ["User latitude is required", "User longitude is required"]
  }
  ```

---

## Project File Structure

```
school-management-api/
├── server.js                              # Main server entry point
├── routes.js                              # API route handlers
├── db.js                                  # Database connection setup
├── validation.js                          # Input validation functions
├── distance.js                            # Distance calculation (Haversine formula)
├── package.json                           # Project dependencies
├── schema.sql                             # MySQL database schema
├── .env.example                           # Environment variables template
├── .gitignore                             # Git ignore rules
├── README.md                              # Basic README
├── SETUP_GUIDE.md                         # This file
└── School_Management_API.postman_collection.json  # Postman collection
```

---

## File Descriptions

### server.js

Main Express server file that:

- Initializes Express app
- Sets up middleware (body-parser)
- Registers routes
- Implements error handling
- Starts the server on specified port

### routes.js

Contains all API endpoint handlers:

- POST `/api/addSchool` - Add new school
- GET `/api/listSchools` - List schools by proximity

### db.js

MySQL connection pool setup:

- Creates connection pool to MySQL
- Tests connection on startup
- Exports pool for use in routes

### validation.js

Input validation functions:

- `validateSchool()` - Validates school data
- `validateUserLocation()` - Validates user coordinates
- Returns validation errors for invalid data

### distance.js

Distance calculation utility:

- `calculateDistance()` - Haversine formula implementation
- Calculates distance between two geographical coordinates
- Returns distance in kilometers

---

## Distance Calculation Details

The API uses the **Haversine Formula** to calculate the shortest distance between two points on Earth's surface, given their latitudes and longitudes.

**Formula:**

```
a = sin²(Δlat/2) + cos(lat1) × cos(lat2) × sin²(Δlon/2)
c = 2 × atan2(√a, √(1−a))
d = R × c
```

Where:

- R = Earth's radius (6371 km)
- lat1, lon1 = User's coordinates
- lat2, lon2 = School's coordinates
- d = Distance in kilometers

**Result**: Distance rounded to 2 decimal places, then schools are sorted in ascending order (nearest first).

---

## Troubleshooting

### Database Connection Error

**Problem**: "Database connection failed"

**Solution**:

1. Verify MySQL is running
2. Check credentials in `.env` file
3. Ensure database exists: `SHOW DATABASES;`
4. Check user permissions

### Port Already in Use

**Problem**: "Error: listen EADDRINUSE"

**Solution**:

```bash
# Change PORT in .env file to a different port (e.g., 3001)
# Or kill the process using port 3000:
lsof -i :3000  # On Mac/Linux
netstat -ano | findstr :3000  # On Windows
```

### Missing Dependencies

**Problem**: Module not found error

**Solution**:

```bash
# Reinstall all dependencies
rm -rf node_modules package-lock.json
npm install
```

### Validation Errors

**Problem**: "Validation failed" responses

**Solution**: Ensure your request includes all required fields:

- For Add School: name, address, latitude, longitude
- For List Schools: latitude, longitude query parameters
- Coordinates must be within valid ranges

---

## Performance Optimization Tips

1. **Index on Location**: The schema includes an index on (latitude, longitude) for faster queries
2. **Connection Pooling**: Uses connection pool with max 10 connections
3. **Sorting in Memory**: For small datasets (< 10,000 schools), sorting in memory is efficient
4. **For Large Datasets**: Consider implementing database-level distance calculation using MySQL spatial extensions

---

## Security Considerations

1. **Input Validation**: All inputs are validated before processing
2. **SQL Injection Prevention**: Uses parameterized queries with mysql2
3. **Environment Variables**: Sensitive credentials stored in .env (not in code)
4. **Error Messages**: Production errors don't expose sensitive details

---

## Deployment to Hosting Services

### Deploying to Heroku

1. Create Heroku account: https://www.heroku.com/
2. Install Heroku CLI
3. Create Procfile:
   ```
   web: npm start
   ```
4. Deploy:
   ```bash
   heroku login
   heroku create your-app-name
   heroku config:set DB_HOST=your_db_host DB_USER=your_user DB_PASSWORD=your_pass DB_NAME=your_db
   git push heroku main
   ```

### Deploying to AWS

1. Use EC2 for compute
2. Use RDS for MySQL database
3. Use Elastic Beanstalk for simplified deployment

### Deploying to DigitalOcean

1. Create droplet (Ubuntu 20.04)
2. SSH into droplet
3. Install Node.js and MySQL
4. Clone repository
5. Set up environment variables
6. Use PM2 for process management:
   ```bash
   npm install -g pm2
   pm2 start server.js --name "school-api"
   ```

---

## Additional Resources

- Express.js Documentation: https://expressjs.com/
- MySQL Documentation: https://dev.mysql.com/doc/
- Postman Documentation: https://learning.postman.com/
- Haversine Formula: https://en.wikipedia.org/wiki/Haversine_formula

---

## Support

For questions or issues:

1. Check the troubleshooting section above
2. Review the code comments
3. Check MySQL and Node.js logs
4. Verify all environment variables are set correctly

---

## Version History

- **v1.0.0**: Initial release with Add School and List Schools APIs

---

This completes the comprehensive setup guide for the School Management API!
