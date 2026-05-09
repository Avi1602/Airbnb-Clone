import React from 'react';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import PropertyCard from '../PropertyCard/PropertyCard';
import './PropertyList.css';

function PropertyList({ properties, loading, title }) {
  if (loading) {
    return (
      <Box className="property-list__loading">
        <CircularProgress color="primary" />
        <Typography variant="body1" sx={{ mt: 2 }}>Finding amazing stays...</Typography>
      </Box>
    );
  }

  if (!properties || properties.length === 0) {
    return (
      <Box className="property-list__empty">
        <Typography variant="h6">No properties found</Typography>
        <Typography variant="body1" color="text.secondary">
          Try adjusting your search or filters to find what you're looking for.
        </Typography>
      </Box>
    );
  }

  return (
    <Box className="property-list">
      {title && (
        <Typography variant="h5" className="property-list__title" sx={{ mb: 3, fontWeight: 700 }}>
          {title}
        </Typography>
      )}
      <Grid container spacing={3}>
        {properties.map((property) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={property._id}>
            <PropertyCard property={property} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default PropertyList;
