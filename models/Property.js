const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  propertyType: { 
    type: String, 
    enum: ['Apartment', 'House', 'Land', 'Commercial'], 
    required: true 
  },
  purpose: { type: String, enum: ['For Sale', 'For Rent'], required: true },
  location: {
    city: { type: String, required: true },
    address: { type: String, required: true }
  },
  bedrooms: { type: Number, default: 0 },
  bathrooms: { type: Number, default: 0 },
  sizeSqFt: { type: Number, default: 0 },
  images: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Property', propertySchema);