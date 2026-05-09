import React, { createContext, useContext, useReducer } from 'react';

const SearchContext = createContext();

const initialState = {
  location: '',
  checkIn: null,
  checkOut: null,
  guests: 1,
  priceRange: [0, 1000],
  propertyType: '',
  coordinates: null,
  results: [],
  loading: false,
  error: null,
};

function searchReducer(state, action) {
  switch (action.type) {
    case 'SET_LOCATION':
      return { ...state, location: action.payload };
    case 'SET_DATES':
      return { ...state, checkIn: action.payload.checkIn, checkOut: action.payload.checkOut };
    case 'SET_GUESTS':
      return { ...state, guests: action.payload };
    case 'SET_PRICE_RANGE':
      return { ...state, priceRange: action.payload };
    case 'SET_PROPERTY_TYPE':
      return { ...state, propertyType: action.payload };
    case 'SET_COORDINATES':
      return { ...state, coordinates: action.payload };
    case 'SET_RESULTS':
      return { ...state, results: action.payload, loading: false, error: null };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

export function SearchProvider({ children }) {
  const [state, dispatch] = useReducer(searchReducer, initialState);

  const setLocation = (location) => dispatch({ type: 'SET_LOCATION', payload: location });
  const setDates = (checkIn, checkOut) => dispatch({ type: 'SET_DATES', payload: { checkIn, checkOut } });
  const setGuests = (guests) => dispatch({ type: 'SET_GUESTS', payload: guests });
  const setPriceRange = (range) => dispatch({ type: 'SET_PRICE_RANGE', payload: range });
  const setPropertyType = (type) => dispatch({ type: 'SET_PROPERTY_TYPE', payload: type });
  const setCoordinates = (coords) => dispatch({ type: 'SET_COORDINATES', payload: coords });
  const setResults = (results) => dispatch({ type: 'SET_RESULTS', payload: results });
  const setLoading = (loading) => dispatch({ type: 'SET_LOADING', payload: loading });
  const setError = (error) => dispatch({ type: 'SET_ERROR', payload: error });
  const resetSearch = () => dispatch({ type: 'RESET' });

  return (
    <SearchContext.Provider value={{
      ...state, setLocation, setDates, setGuests, setPriceRange,
      setPropertyType, setCoordinates, setResults, setLoading, setError, resetSearch,
    }}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (!context) throw new Error('useSearch must be used within a SearchProvider');
  return context;
}

export default SearchContext;
