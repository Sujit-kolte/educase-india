// Validation functions
const validateSchool = (data) => {
  const errors = [];

  // Validate name
  if (!data.name || typeof data.name !== "string" || data.name.trim() === "") {
    errors.push("Name is required and must be a non-empty string");
  }

  // Validate address
  if (
    !data.address ||
    typeof data.address !== "string" ||
    data.address.trim() === ""
  ) {
    errors.push("Address is required and must be a non-empty string");
  }

  // Validate latitude
  if (data.latitude === undefined || data.latitude === null) {
    errors.push("Latitude is required");
  } else if (isNaN(parseFloat(data.latitude))) {
    errors.push("Latitude must be a valid number");
  } else {
    const lat = parseFloat(data.latitude);
    if (lat < -90 || lat > 90) {
      errors.push("Latitude must be between -90 and 90");
    }
  }

  // Validate longitude
  if (data.longitude === undefined || data.longitude === null) {
    errors.push("Longitude is required");
  } else if (isNaN(parseFloat(data.longitude))) {
    errors.push("Longitude must be a valid number");
  } else {
    const lon = parseFloat(data.longitude);
    if (lon < -180 || lon > 180) {
      errors.push("Longitude must be between -180 and 180");
    }
  }

  return {
    isValid: errors.length === 0,
    errors: errors,
  };
};

const validateUserLocation = (data) => {
  const errors = [];

  // Validate user latitude
  if (data.latitude === undefined || data.latitude === null) {
    errors.push("User latitude is required");
  } else if (isNaN(parseFloat(data.latitude))) {
    errors.push("User latitude must be a valid number");
  } else {
    const lat = parseFloat(data.latitude);
    if (lat < -90 || lat > 90) {
      errors.push("User latitude must be between -90 and 90");
    }
  }

  // Validate user longitude
  if (data.longitude === undefined || data.longitude === null) {
    errors.push("User longitude is required");
  } else if (isNaN(parseFloat(data.longitude))) {
    errors.push("User longitude must be a valid number");
  } else {
    const lon = parseFloat(data.longitude);
    if (lon < -180 || lon > 180) {
      errors.push("User longitude must be between -180 and 180");
    }
  }

  return {
    isValid: errors.length === 0,
    errors: errors,
  };
};

module.exports = {
  validateSchool,
  validateUserLocation,
};
