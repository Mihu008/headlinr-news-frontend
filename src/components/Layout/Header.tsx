import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  useTheme,
  useMediaQuery,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  Tooltip,
} from '@mui/material';
import { Menu, X, LogOut, Moon, Sun } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useThemeMode } from '../../contexts/ThemeContext';

export const Header: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isAuthenticated } = useAuth();
  const { mode, toggleTheme } = useThemeMode();
  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('sm'));

  const navItems = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'News', path: '/news' },
  ];

  const handleNavigation = (path: string) => {
    navigate(path);
    setDrawerOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setDrawerOpen(false);
  };

  if (!isAuthenticated) return null;

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            {/* Logo */}
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                cursor: 'pointer',
                color: 'white',
                mr: 4,
              }}
              onClick={() => navigate('/dashboard')}
            >
              📰 News Aggregator
            </Typography>

            {/* Desktop Navigation */}
            {!isMobile && (
              <Box sx={{ display: 'flex', gap: 1, ml: 'auto', alignItems: 'center' }}>
                {navItems.map((item) => (
                  <Button
                    key={item.path}
                    onClick={() => handleNavigation(item.path)}
                    sx={{
                      color: location.pathname === item.path ? '#fff' : 'rgba(255,255,255,0.8)',
                      fontWeight: location.pathname === item.path ? 600 : 500,
                      textTransform: 'none',
                      fontSize: '1rem',
                      position: 'relative',
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        bottom: '-4px',
                        left: 0,
                        right: 0,
                        height: '3px',
                        background: '#fff',
                        borderRadius: '2px',
                        transform:
                          location.pathname === item.path ? 'scaleX(1)' : 'scaleX(0)',
                        transition: 'transform 0.3s ease',
                      },
                      '&:hover::after': {
                        transform: 'scaleX(1)',
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                ))}

                {/* Dark Mode Toggle & User Info */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 2 }}>
                  <Tooltip title={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}>
                    <IconButton
                      onClick={toggleTheme}
                      sx={{
                        color: 'white',
                        transition: 'transform 0.3s ease',
                        '&:hover': {
                          transform: 'rotate(20deg)',
                        },
                      }}
                    >
                      {mode === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                    </IconButton>
                  </Tooltip>

                  <Divider
                    orientation="vertical"
                    flexItem
                    sx={{
                      my: 1,
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    }}
                  />

                  {/* User Info and Logout */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)' }}>
                      {user?.name}
                    </Typography>
                    <Button
                      onClick={handleLogout}
                      endIcon={<LogOut size={18} />}
                      sx={{
                        color: 'white',
                        textTransform: 'none',
                        '&:hover': {
                          backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        },
                      }}
                    >
                      Sign Out
                    </Button>
                  </Box>
                </Box>
              </Box>
            )}

            {/* Mobile Menu Button & Theme Toggle */}
            {isMobile && (
              <Box sx={{ display: 'flex', gap: 0.5, ml: 'auto' }}>
                <Tooltip title={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}>
                  <IconButton
                    onClick={toggleTheme}
                    sx={{
                      color: 'white',
                      transition: 'transform 0.3s ease',
                      '&:hover': {
                        transform: 'rotate(20deg)',
                      },
                    }}
                  >
                    {mode === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                  </IconButton>
                </Tooltip>
                <IconButton
                  color="inherit"
                  onClick={() => setDrawerOpen(true)}
                  sx={{ color: 'white' }}
                >
                  <Menu size={24} />
                </IconButton>
              </Box>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box
          sx={{
            width: 280,
            pt: 2,
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', px: 2, mb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Menu
            </Typography>
            <IconButton onClick={() => setDrawerOpen(false)} size="small">
              <X size={20} />
            </IconButton>
          </Box>

          <Divider />

          <List sx={{ flex: 1 }}>
            {navItems.map((item) => (
              <ListItem key={item.path} disablePadding>
                <ListItemButton
                  onClick={() => handleNavigation(item.path)}
                  selected={location.pathname === item.path}
                  sx={{
                    backgroundColor:
                      location.pathname === item.path
                        ? 'rgba(102, 126, 234, 0.1)'
                        : 'transparent',
                    color:
                      location.pathname === item.path ? '#667eea' : 'text.primary',
                    fontWeight: location.pathname === item.path ? 600 : 500,
                  }}
                >
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Divider />

          {/* Mobile Theme Toggle */}
          <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Tooltip title={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}>
              <IconButton
                onClick={toggleTheme}
                size="small"
                sx={{
                  color: 'text.primary',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'rotate(20deg)',
                  },
                }}
              >
                {mode === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </IconButton>
            </Tooltip>
            <Typography variant="body2" sx={{ ml: 1 }}>
              {mode === 'light' ? 'Dark Mode' : 'Light Mode'}
            </Typography>
          </Box>

          <Divider />

          {/* Mobile User Info */}
          <Box sx={{ p: 2, backgroundColor: '#f8f9fa', borderTop: '1px solid #eee' }}>
            <Typography variant="caption" color="text.secondary">
              Logged in as
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600, mb: 2 }}>
              {user?.name}
            </Typography>
            <Button
              fullWidth
              variant="outlined"
              color="error"
              endIcon={<LogOut size={18} />}
              onClick={handleLogout}
              sx={{ textTransform: 'none' }}
            >
              Sign Out
            </Button>
          </Box>
        </Box>
      </Drawer>
    </>
  );
};
