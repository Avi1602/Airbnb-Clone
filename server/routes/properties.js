const express = require('express');
const Property = require('../models/Property');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/properties/featured — top-rated active listings
router.get('/featured', async (req, res) => {
  try {
    const properties = await Property.find({ isActive: true })
      .sort({ rating: -1 })
      .limit(12)
      .populate('host', 'name isSuperhost avatar')
      .lean();
    res.json({ properties });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /api/properties/search — search with filters
router.get('/search', async (req, res) => {
  try {
    const { location, checkIn, checkOut, guests, minPrice, maxPrice, type, lat, lng, radius, page = 1, limit = 20 } = req.query;

    const filter = { isActive: true };

    if (location) {
      filter.$text = { $search: location };
    }

    if (guests) {
      filter.maxGuests = { $gte: Number(guests) };
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (type) {
      filter.propertyType = type;
    }

    // Geolocation search
    if (lat && lng) {
      const radiusKm = Number(radius) || 50;
      filter['location.coordinates'] = {
        $near: {
          $geometry: { type: 'Point', coordinates: [Number(lng), Number(lat)] },
          $maxDistance: radiusKm * 1000,
        },
      };
      delete filter.$text; // $text and $near can't combine
    }

    // Date availability filtering
    if (checkIn && checkOut) {
      filter.$or = [
        { availability: { $size: 0 } },
        {
          availability: {
            $not: {
              $elemMatch: {
                startDate: { $lt: new Date(checkOut) },
                endDate: { $gt: new Date(checkIn) },
              },
            },
          },
        },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [properties, total] = await Promise.all([
      Property.find(filter)
        .populate('host', 'name isSuperhost avatar')
        .sort(lat ? undefined : { rating: -1 })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Property.countDocuments(filter),
    ]);

    res.json({
      properties,
      pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / Number(limit)) },
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /api/properties/nearby — geospatial query
router.get('/nearby', async (req, res) => {
  try {
    const { lat, lng, radius = 50 } = req.query;
    if (!lat || !lng) return res.status(400).json({ message: 'lat and lng are required' });

    const properties = await Property.find({
      isActive: true,
      'location.coordinates': {
        $near: {
          $geometry: { type: 'Point', coordinates: [Number(lng), Number(lat)] },
          $maxDistance: Number(radius) * 1000,
        },
      },
    })
      .limit(20)
      .populate('host', 'name isSuperhost avatar')
      .lean();

    res.json({ properties });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /api/properties/:id — single property
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate('host', 'name isSuperhost avatar bio')
      .lean();
    if (!property) return res.status(404).json({ message: 'Property not found' });
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// POST /api/properties — create (protected)
router.post('/', protect, async (req, res) => {
  try {
    const property = await Property.create({ ...req.body, host: req.user._id });
    res.status(201).json(property);
  } catch (error) {
    res.status(400).json({ message: 'Validation error', error: error.message });
  }
});

module.exports = router;
