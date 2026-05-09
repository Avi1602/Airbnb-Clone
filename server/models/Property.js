const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, required: true, maxlength: 5000 },
    images: [{ type: String }],
    price: { type: Number, required: true, min: 0 },
    propertyType: {
      type: String,
      required: true,
      enum: ['Apartment', 'House', 'Villa', 'Cabin', 'Cottage', 'Studio', 'Loft', 'Room'],
    },
    location: {
      address: { type: String },
      city: { type: String, required: true },
      state: { type: String, required: true },
      country: { type: String, required: true, default: 'USA' },
      zipCode: { type: String },
      coordinates: {
        type: { type: String, enum: ['Point'], default: 'Point' },
        coordinates: { type: [Number], required: true }, // [longitude, latitude]
      },
    },
    host: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    bedrooms: { type: Number, required: true, min: 0 },
    bathrooms: { type: Number, required: true, min: 0 },
    maxGuests: { type: Number, required: true, min: 1 },
    amenities: [{ type: String }],
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    availability: [{
      startDate: { type: Date },
      endDate: { type: Date },
    }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Geospatial index for location-based queries (sub-200ms)
propertySchema.index({ 'location.coordinates': '2dsphere' });

// Compound indexes for search performance
propertySchema.index({ price: 1, 'location.city': 1 });
propertySchema.index({ propertyType: 1, price: 1 });
propertySchema.index({ 'location.city': 'text', title: 'text', description: 'text' });
propertySchema.index({ isActive: 1, rating: -1 });

// Virtual for formatted coordinates
propertySchema.virtual('coords').get(function () {
  if (this.location?.coordinates?.coordinates) {
    return {
      lng: this.location.coordinates.coordinates[0],
      lat: this.location.coordinates.coordinates[1],
    };
  }
  return null;
});

propertySchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Property', propertySchema);
