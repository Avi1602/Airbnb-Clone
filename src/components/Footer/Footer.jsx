import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import LanguageIcon from '@mui/icons-material/Language';
import './Footer.css';

const footerSections = [
  {
    title: 'Support',
    links: ['Help Center', 'AirCover', 'Anti-discrimination', 'Disability support', 'Cancellation options', 'Report a concern'],
  },
  {
    title: 'Hosting',
    links: ['Airbnb your home', 'AirCover for Hosts', 'Hosting resources', 'Community forum', 'Hosting responsibly', 'Airbnb-friendly apartments'],
  },
  {
    title: 'Airbnb',
    links: ['Newsroom', 'New features', 'Careers', 'Investors', 'Gift cards', 'Airbnb.org emergency stays'],
  },
];

function Footer() {
  return (
    <Box component="footer" className="footer" sx={{ backgroundColor: '#F7F7F7', borderTop: '1px solid #ddd' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} className="footer__sections">
          {footerSections.map((section) => (
            <Grid item xs={12} sm={4} key={section.title}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>{section.title}</Typography>
              {section.links.map((link) => (
                <Link key={link} href="#" underline="hover" display="block" color="text.secondary"
                  sx={{ mb: 1, fontSize: '0.875rem' }}>
                  {link}
                </Link>
              ))}
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Box className="footer__bottom">
          <Box className="footer__info">
            <Typography variant="body2" color="text.secondary">
              © {new Date().getFullYear()} Airbnb Clone. Built by Abhishek Gupta.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, ml: 2 }}>
              <Link href="#" variant="body2" color="text.secondary" underline="hover">Privacy</Link>
              <Link href="#" variant="body2" color="text.secondary" underline="hover">Terms</Link>
              <Link href="#" variant="body2" color="text.secondary" underline="hover">Sitemap</Link>
            </Box>
          </Box>
          <Box className="footer__social">
            <IconButton size="small" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <LanguageIcon fontSize="small" />
              <Typography variant="body2">English (US)</Typography>
            </IconButton>
            <IconButton size="small"><FacebookIcon fontSize="small" /></IconButton>
            <IconButton size="small"><TwitterIcon fontSize="small" /></IconButton>
            <IconButton size="small"><InstagramIcon fontSize="small" /></IconButton>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;
