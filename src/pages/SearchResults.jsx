import React, { useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import SearchBar from '../components/SearchBar/SearchBar';
import PropertyList from '../components/PropertyList/PropertyList';
import MapView from '../components/Map/MapView';
import { useProperties } from '../hooks/useProperties';

function SearchResults() {
  const [searchParams] = useSearchParams();
  const { properties, loading, searchProperties } = useProperties();

  const runSearch = useCallback(() => {
    const params = Object.fromEntries(searchParams.entries());
    searchProperties(params);
  }, [searchParams, searchProperties]);

  useEffect(() => {
    runSearch();
  }, [runSearch]);

  const handleSearch = (queryString) => {
    const params = Object.fromEntries(new URLSearchParams(queryString));
    searchProperties(params);
  };

  const location = searchParams.get('location');

  return (
    <Box>
      <Box sx={{ borderBottom: '1px solid #eee', py: 2, px: 3 }}>
        <Container maxWidth="lg">
          <SearchBar variant="compact" onSearch={handleSearch} />
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          {loading ? 'Searching...' : `${properties.length} stays`}
          {location && ` in "${location}"`}
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={7} lg={8}>
            <PropertyList properties={properties} loading={loading} />
          </Grid>
          <Grid item xs={12} md={5} lg={4} sx={{ position: { md: 'sticky' }, top: 80, alignSelf: 'flex-start' }}>
            <MapView properties={properties} zoom={6} />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default SearchResults;
