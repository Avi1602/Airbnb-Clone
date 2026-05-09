import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import StarIcon from '@mui/icons-material/Star';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import IconButton from '@mui/material/IconButton';
import { formatPrice } from '../../utils/helpers';
import './PropertyCard.css';

function PropertyCard({ property }) {
  const navigate = useNavigate();
  const { _id, title, images, price, location, rating, reviewCount, propertyType, host } = property;

  return (
    <Card className="property-card" onClick={() => navigate(`/property/${_id}`)}>
      <Box className="property-card__image-wrapper">
        <CardMedia
          component="img"
          image={images?.[0] || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800'}
          alt={title}
          className="property-card__image"
        />
        <IconButton className="property-card__favorite" onClick={(e) => e.stopPropagation()} size="small">
          <FavoriteBorderIcon sx={{ color: '#fff', filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))' }} />
        </IconButton>
        {host?.isSuperhost && (
          <Chip label="Superhost" size="small" className="property-card__badge"
            sx={{ position: 'absolute', top: 12, left: 12, backgroundColor: '#fff', fontWeight: 600, fontSize: '0.7rem' }} />
        )}
      </Box>
      <CardContent className="property-card__content">
        <Box className="property-card__header">
          <Typography variant="subtitle1" className="property-card__location" sx={{ fontWeight: 600 }}>
            {location.city}, {location.state}
          </Typography>
          <Box className="property-card__rating">
            <StarIcon sx={{ fontSize: 14, color: '#222' }} />
            <Typography variant="body2" sx={{ fontWeight: 600, ml: 0.3 }}>{rating}</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ ml: 0.3 }}>({reviewCount})</Typography>
          </Box>
        </Box>
        <Typography variant="body2" color="text.secondary" noWrap>{title}</Typography>
        <Typography variant="body2" color="text.secondary">{propertyType}</Typography>
        <Typography variant="subtitle1" sx={{ mt: 0.5, fontWeight: 600 }}>
          {formatPrice(price)} <Typography component="span" variant="body2" color="text.secondary">/ night</Typography>
        </Typography>
      </CardContent>
    </Card>
  );
}

export default PropertyCard;
