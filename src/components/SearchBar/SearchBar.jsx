import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';
import Collapse from '@mui/material/Collapse';
import SearchIcon from '@mui/icons-material/Search';
import TuneIcon from '@mui/icons-material/Tune';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { useSearch } from '../../context/SearchContext';
import { buildSearchParams } from '../../utils/helpers';
import './SearchBar.css';

function SearchBar({ onSearch, variant = 'full' }) {
  const navigate = useNavigate();
  const search = useSearch();
  const [showFilters, setShowFilters] = useState(false);
  const [localLocation, setLocalLocation] = useState(search.location);
  const [localCheckIn, setLocalCheckIn] = useState(search.checkIn);
  const [localCheckOut, setLocalCheckOut] = useState(search.checkOut);
  const [localGuests, setLocalGuests] = useState(search.guests);
  const [localPriceRange, setLocalPriceRange] = useState(search.priceRange);

  const handleSearch = () => {
    search.setLocation(localLocation);
    search.setDates(localCheckIn, localCheckOut);
    search.setGuests(localGuests);
    search.setPriceRange(localPriceRange);

    const params = buildSearchParams({
      location: localLocation, checkIn: localCheckIn, checkOut: localCheckOut,
      guests: localGuests, priceRange: localPriceRange, coordinates: search.coordinates,
    });

    if (onSearch) {
      onSearch(params);
    } else {
      navigate(`/search?${params}`);
    }
  };

  const handleGeolocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        search.setCoordinates({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocalLocation('Near me');
      },
      () => console.warn('Geolocation permission denied')
    );
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box className={`search-bar search-bar--${variant}`}>
        <Box className="search-bar__main">
          <TextField
            placeholder="Where are you going?"
            value={localLocation}
            onChange={(e) => setLocalLocation(e.target.value)}
            variant="outlined"
            size="small"
            className="search-bar__location"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start"><SearchIcon color="action" /></InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={handleGeolocation} title="Use my location">
                    <MyLocationIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{ flex: 2, minWidth: 200 }}
          />

          <DatePicker
            label="Check-in"
            value={localCheckIn}
            onChange={setLocalCheckIn}
            slotProps={{ textField: { size: 'small', sx: { flex: 1, minWidth: 140 } } }}
            minDate={new Date()}
          />

          <DatePicker
            label="Check-out"
            value={localCheckOut}
            onChange={setLocalCheckOut}
            slotProps={{ textField: { size: 'small', sx: { flex: 1, minWidth: 140 } } }}
            minDate={localCheckIn || new Date()}
          />

          <TextField
            type="number"
            label="Guests"
            value={localGuests}
            onChange={(e) => setLocalGuests(Math.max(1, Number(e.target.value)))}
            size="small"
            inputProps={{ min: 1, max: 16 }}
            sx={{ width: 90 }}
          />

          <IconButton onClick={() => setShowFilters(!showFilters)} color={showFilters ? 'primary' : 'default'}>
            <TuneIcon />
          </IconButton>

          <Button variant="contained" color="primary" onClick={handleSearch}
            sx={{ borderRadius: 40, px: 3, minWidth: 'auto' }}
            startIcon={<SearchIcon />}>
            Search
          </Button>
        </Box>

        <Collapse in={showFilters}>
          <Box className="search-bar__filters">
            <Box sx={{ width: 300 }}>
              <Typography variant="body2" gutterBottom>
                Price Range: ${localPriceRange[0]} – ${localPriceRange[1]}
              </Typography>
              <Slider
                value={localPriceRange}
                onChange={(_, val) => setLocalPriceRange(val)}
                min={0} max={1000} step={10}
                valueLabelDisplay="auto"
                valueLabelFormat={(v) => `$${v}`}
              />
            </Box>
          </Box>
        </Collapse>
      </Box>
    </LocalizationProvider>
  );
}

export default SearchBar;
