const express = require("express");
const pool = require("./db");
const { validateSchool, validateUserLocation } = require("./validation");
const { calculateDistance } = require("./distance");

const router = express.Router();

/**
 * POST /api/addSchool
 * Add a new school to the database
 */
router.post("/addSchool", async (req, res) => {
  try {
    const { name, address, latitude, longitude } = req.body;

    // Validate input
    const validation = validateSchool({ name, address, latitude, longitude });
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.errors,
      });
    }

    // Prepare data
    const schoolData = {
      name: name.trim(),
      address: address.trim(),
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
    };

    // Insert into database
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)",
        [
          schoolData.name,
          schoolData.address,
          schoolData.latitude,
          schoolData.longitude,
        ],
      );

      res.status(201).json({
        success: true,
        message: "School added successfully",
        data: {
          id: result.insertId,
          ...schoolData,
        },
      });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error("Error adding school:", error);
    res.status(500).json({
      success: false,
      message: "Error adding school",
      error: error.message,
    });
  }
});

/**
 * GET /api/listSchools
 * Get all schools sorted by proximity to user location
 * Query parameters: latitude, longitude
 */
router.get("/listSchools", async (req, res) => {
  try {
    const { latitude, longitude } = req.query;

    // Validate user location
    const validation = validateUserLocation({ latitude, longitude });
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.errors,
      });
    }

    const userLat = parseFloat(latitude);
    const userLon = parseFloat(longitude);

    // Fetch all schools from database
    const connection = await pool.getConnection();
    try {
      const [schools] = await connection.query("SELECT * FROM schools");

      // Calculate distance for each school and sort
      const schoolsWithDistance = schools.map((school) => ({
        ...school,
        distance: calculateDistance(
          userLat,
          userLon,
          school.latitude,
          school.longitude,
        ),
      }));

      // Sort by distance (ascending)
      schoolsWithDistance.sort((a, b) => a.distance - b.distance);

      res.status(200).json({
        success: true,
        message: "Schools retrieved and sorted by proximity",
        data: {
          userLocation: {
            latitude: userLat,
            longitude: userLon,
          },
          count: schoolsWithDistance.length,
          schools: schoolsWithDistance,
        },
      });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error("Error fetching schools:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching schools",
      error: error.message,
    });
  }
});

module.exports = router;
