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
