import { format, differenceInDays, isValid } from 'date-fns';

export const formatPrice = (price, currency = 'USD') =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(price);

export const formatDate = (date) =>
  isValid(new Date(date)) ? format(new Date(date), 'MMM dd, yyyy') : '';

export const calculateTotalPrice = (pricePerNight, checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0;
  const nights = differenceInDays(new Date(checkOut), new Date(checkIn));
  return nights > 0 ? nights * pricePerNight : 0;
};

export const getNightCount = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0;
  return Math.max(0, differenceInDays(new Date(checkOut), new Date(checkIn)));
};

export const truncateText = (text, maxLength = 150) =>
  text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;

export const getStarRating = (rating) =>
  '★'.repeat(Math.floor(rating)) + (rating % 1 >= 0.5 ? '½' : '') + '☆'.repeat(5 - Math.ceil(rating));

export const buildSearchParams = (searchState) => {
  const params = new URLSearchParams();
  if (searchState.location) params.set('location', searchState.location);
  if (searchState.checkIn) params.set('checkIn', searchState.checkIn.toISOString());
  if (searchState.checkOut) params.set('checkOut', searchState.checkOut.toISOString());
  if (searchState.guests > 1) params.set('guests', searchState.guests);
  if (searchState.priceRange[0] > 0) params.set('minPrice', searchState.priceRange[0]);
  if (searchState.priceRange[1] < 1000) params.set('maxPrice', searchState.priceRange[1]);
  if (searchState.propertyType) params.set('type', searchState.propertyType);
  if (searchState.coordinates) {
    params.set('lat', searchState.coordinates.lat);
    params.set('lng', searchState.coordinates.lng);
  }
  return params.toString();
};

export const debounce = (func, wait = 300) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};
