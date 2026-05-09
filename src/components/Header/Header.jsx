import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Avatar from '@mui/material/Avatar';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Box from '@mui/material/Box';
import MenuIcon from '@mui/icons-material/Menu';
import LanguageIcon from '@mui/icons-material/Language';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import './Header.css';

function Header() {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

  return (
    <AppBar position="sticky" className="header" elevation={1} sx={{ backgroundColor: '#fff', color: '#222' }}>
      <Toolbar className="header__toolbar">
        <Link to="/" className="header__logo" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
          <Typography variant="h5" sx={{ color: '#FF5A5F', fontWeight: 800, letterSpacing: -1 }}>
            airbnb
          </Typography>
        </Link>

        <Box className="header__center">
          <Button onClick={() => navigate('/search')} sx={{ borderRadius: 40, border: '1px solid #ddd', px: 3, py: 1, boxShadow: '0 1px 2px rgba(0,0,0,0.08)' }}>
            <Typography variant="body2" sx={{ fontWeight: 600, mr: 1 }}>Anywhere</Typography>
            <Typography variant="body2" sx={{ fontWeight: 600, mr: 1, borderLeft: '1px solid #ddd', pl: 1 }}>Any week</Typography>
            <Typography variant="body2" sx={{ color: '#717171', borderLeft: '1px solid #ddd', pl: 1 }}>Add guests</Typography>
          </Button>
        </Box>

        <Box className="header__right">
          <Button sx={{ color: '#222', fontWeight: 600, fontSize: '0.875rem' }}>
            Become a Host
          </Button>
          <IconButton size="small"><LanguageIcon fontSize="small" /></IconButton>
          <Button
            className="header__profile"
            onClick={(e) => setAnchorEl(e.currentTarget)}
            sx={{ border: '1px solid #ddd', borderRadius: 40, px: 1.5, py: 0.5, ml: 1 }}
          >
            <MenuIcon fontSize="small" sx={{ mr: 1, color: '#717171' }} />
            <Avatar sx={{ width: 30, height: 30, bgcolor: '#717171' }}>
              <AccountCircleIcon />
            </Avatar>
          </Button>
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}
            PaperProps={{ sx: { borderRadius: 2, minWidth: 200, mt: 1 } }}>
            <MenuItem onClick={() => setAnchorEl(null)} sx={{ fontWeight: 600 }}>Sign up</MenuItem>
            <MenuItem onClick={() => setAnchorEl(null)}>Log in</MenuItem>
            <MenuItem divider />
            <MenuItem onClick={() => setAnchorEl(null)}>Host your home</MenuItem>
            <MenuItem onClick={() => setAnchorEl(null)}>Help</MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
