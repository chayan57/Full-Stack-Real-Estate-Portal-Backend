const Property = require("../models/Property");

// @desc    Get all properties with filtering
// @route   GET /api/properties
exports.getProperties = async (req, res) => {
  try {
    const { city, propertyType, purpose } = req.query;

    let query = {};

    if (city) {
      query["location.city"] = {
        $regex: city,
        $options: "i",
      };
    }

    if (propertyType) {
      query.propertyType = propertyType;
    }

    if (purpose) {
      query.purpose = purpose;
    }

    const properties = await Property.find(query)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: properties.length,
      data: properties,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// @desc    Get single property
// @route   GET /api/properties/:id
exports.getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    res.status(200).json({
      success: true,
      data: property,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// @desc    Create new property with images
// @route   POST /api/properties
exports.createProperty = async (req, res) => {
  try {
    let imageUrls = [];

    // Get uploaded image URLs
    if (req.files && req.files.length > 0) {
      imageUrls = req.files.map((file) => file.path);
    }

    const propertyData = {
      ...req.body,

      location: {
        city: req.body.city,
        address: req.body.address,
      },

      images: imageUrls,
    };

    const property = await Property.create(propertyData);

    res.status(201).json({
      success: true,
      data: property,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};