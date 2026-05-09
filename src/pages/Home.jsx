import React from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import SearchBar from '../components/SearchBar/SearchBar';
import PropertyList from '../components/PropertyList/PropertyList';
import { useProperties } from '../hooks/useProperties';

const categories = [
  { label: 'Beach', icon: '🏖️', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400' },
  { label: 'Mountain', icon: '⛰️', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400' },
  { label: 'City', icon: '🏙️', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400' },
  { label: 'Countryside', icon: '🌿', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400' },
];

function Home() {
  const { properties, loading } = useProperties();

  return (
    <Box>
      {/* Hero Section */}
      <Box sx={{
        background: 'linear-gradient(135deg, #FF5A5F 0%, #FF787C 50%, #FC8B6B 100%)',
        py: { xs: 6, md: 10 }, px: 3, textAlign: 'center',
      }}>
        <Container maxWidth="md">
          <Typography variant="h2" sx={{ color: '#fff', fontWeight: 800, mb: 2, fontSize: { xs: '2rem', md: '3.5rem' } }}>
            Find your next adventure
          </Typography>
          <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.9)', mb: 4, fontWeight: 400 }}>
            Discover unique homes and experiences around the world
          </Typography>
          <SearchBar variant="full" />
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Explore Categories */}
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>Explore nearby</Typography>
        <Grid container spacing={2} sx={{ mb: 6 }}>
          {categories.map((cat) => (
            <Grid item xs={6} sm={3} key={cat.label}>
              <Card sx={{ display: 'flex', alignItems: 'center', p: 2, cursor: 'pointer',
                '&:hover': { boxShadow: '0 4px 20px rgba(0,0,0,0.12)' } }}>
                <CardMedia component="img" image={cat.image} alt={cat.label}
                  sx={{ width: 64, height: 64, borderRadius: 2, objectFit: 'cover', mr: 2 }} />
                <CardContent sx={{ p: '0 !important' }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{cat.label}</Typography>
                  <Typography variant="body2" color="text.secondary">Browse stays</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Featured Listings */}
        <PropertyList properties={properties} loading={loading} title="Featured stays" />

        {/* Experience Banner */}
        <Box sx={{
          mt: 6, p: { xs: 4, md: 8 }, borderRadius: 3,
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
          color: '#fff', textAlign: 'center',
        }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>Try hosting</Typography>
          <Typography variant="body1" sx={{ mb: 3, color: 'rgba(255,255,255,0.8)', maxWidth: 500, mx: 'auto' }}>
            Earn extra income and unlock new opportunities by sharing your space.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default Home;
