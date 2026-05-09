import { useState, useEffect, useCallback } from 'react';
import { propertyService } from '../services/api';

// Sample data for demo mode (when backend is not connected)
const SAMPLE_PROPERTIES = [
  {
    _id: '1',
    title: 'Cozy Downtown Loft with City Views',
    description: 'A beautifully designed loft in the heart of downtown with panoramic city views, modern amenities, and walking distance to restaurants and nightlife.',
    images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'],
    price: 129,
    location: { city: 'New York', state: 'NY', country: 'USA', coordinates: { lat: 40.7128, lng: -74.006 } },
    propertyType: 'Apartment',
    bedrooms: 1, bathrooms: 1, maxGuests: 2,
    amenities: ['WiFi', 'Kitchen', 'Air conditioning', 'Washer', 'TV', 'Elevator'],
    rating: 4.8, reviewCount: 124,
    host: { name: 'Sarah', isSuperhost: true },
  },
  {
    _id: '2',
    title: 'Beachfront Villa with Private Pool',
    description: 'Luxurious beachfront villa featuring a private infinity pool, direct beach access, and stunning sunset views. Perfect for families and groups.',
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800'],
    price: 349,
    location: { city: 'Malibu', state: 'CA', country: 'USA', coordinates: { lat: 34.0259, lng: -118.7798 } },
    propertyType: 'Villa',
    bedrooms: 4, bathrooms: 3, maxGuests: 8,
    amenities: ['WiFi', 'Pool', 'Kitchen', 'Beach access', 'Parking', 'BBQ grill'],
    rating: 4.95, reviewCount: 89,
    host: { name: 'Michael', isSuperhost: true },
  },
  {
    _id: '3',
    title: 'Mountain Cabin Retreat',
    description: 'Escape to this charming cabin nestled in the mountains. Enjoy hiking trails, a cozy fireplace, and breathtaking mountain views.',
    images: ['https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800'],
    price: 195,
    location: { city: 'Aspen', state: 'CO', country: 'USA', coordinates: { lat: 39.1911, lng: -106.8175 } },
    propertyType: 'Cabin',
    bedrooms: 3, bathrooms: 2, maxGuests: 6,
    amenities: ['WiFi', 'Fireplace', 'Kitchen', 'Hot tub', 'Parking', 'Mountain view'],
    rating: 4.9, reviewCount: 201,
    host: { name: 'Emily', isSuperhost: false },
  },
  {
    _id: '4',
    title: 'Modern Studio in Arts District',
    description: 'Sleek and stylish studio in the vibrant Arts District. Surrounded by galleries, cafes, and boutique shops.',
    images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'],
    price: 89,
    location: { city: 'Los Angeles', state: 'CA', country: 'USA', coordinates: { lat: 34.0407, lng: -118.2368 } },
    propertyType: 'Apartment',
    bedrooms: 0, bathrooms: 1, maxGuests: 2,
    amenities: ['WiFi', 'Kitchen', 'Air conditioning', 'Workspace'],
    rating: 4.6, reviewCount: 67,
    host: { name: 'David', isSuperhost: false },
  },
  {
    _id: '5',
    title: 'Lakeside Cottage with Dock',
    description: 'Peaceful lakeside cottage with a private dock. Enjoy kayaking, fishing, and stargazing from this serene retreat.',
    images: ['https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800'],
    price: 175,
    location: { city: 'Lake Tahoe', state: 'CA', country: 'USA', coordinates: { lat: 39.0968, lng: -120.0324 } },
    propertyType: 'Cottage',
    bedrooms: 2, bathrooms: 1, maxGuests: 4,
    amenities: ['WiFi', 'Kitchen', 'Lake access', 'Dock', 'Kayaks', 'Fireplace'],
    rating: 4.85, reviewCount: 156,
    host: { name: 'Jessica', isSuperhost: true },
  },
  {
    _id: '6',
    title: 'Penthouse Suite with Rooftop Terrace',
    description: 'Stunning penthouse with a private rooftop terrace offering 360-degree city views. Premium finishes throughout.',
    images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'],
    price: 450,
    location: { city: 'Miami', state: 'FL', country: 'USA', coordinates: { lat: 25.7617, lng: -80.1918 } },
    propertyType: 'Apartment',
    bedrooms: 3, bathrooms: 2, maxGuests: 6,
    amenities: ['WiFi', 'Pool', 'Gym', 'Rooftop', 'Concierge', 'Parking'],
    rating: 4.92, reviewCount: 43,
    host: { name: 'Alex', isSuperhost: true },
  },
];

export function useProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchFeatured = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await propertyService.getFeatured();
      setProperties(data.properties || data);
    } catch {
      // Fallback to sample data for demo
      setProperties(SAMPLE_PROPERTIES);
    } finally {
      setLoading(false);
    }
  }, []);

  const searchProperties = useCallback(async (params) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await propertyService.search(params);
      setProperties(data.properties || data);
    } catch {
      // Filter sample data based on search params for demo
      let filtered = [...SAMPLE_PROPERTIES];
      if (params.location) {
        const loc = params.location.toLowerCase();
        filtered = filtered.filter(
          (p) => p.location.city.toLowerCase().includes(loc) ||
                 p.location.state.toLowerCase().includes(loc)
        );
      }
      if (params.guests) {
        filtered = filtered.filter((p) => p.maxGuests >= Number(params.guests));
      }
      if (params.minPrice) {
        filtered = filtered.filter((p) => p.price >= Number(params.minPrice));
      }
      if (params.maxPrice) {
        filtered = filtered.filter((p) => p.price <= Number(params.maxPrice));
      }
      setProperties(filtered.length > 0 ? filtered : SAMPLE_PROPERTIES);
    } finally {
      setLoading(false);
    }
  }, []);

  const getProperty = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await propertyService.getById(id);
      return data;
    } catch {
      return SAMPLE_PROPERTIES.find((p) => p._id === id) || SAMPLE_PROPERTIES[0];
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFeatured();
  }, [fetchFeatured]);

  return { properties, loading, error, searchProperties, getProperty, fetchFeatured };
}

export default useProperties;
