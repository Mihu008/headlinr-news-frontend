import React from 'react';
import { Box, Container, Typography, IconButton } from '@mui/material';
import { Newspaper, Moon, Sun } from 'lucide-react';
import { useThemeMode } from '../../../contexts/ThemeContext';
import { AuthCard } from '../../auth';

export const LandingPage: React.FC = () => {
  const { mode, toggleTheme } = useThemeMode();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: (t) =>
          t.palette.mode === 'dark'
            ? 'radial-gradient(ellipse at 20% 0%, rgba(94,53,177,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 100%, rgba(0,172,193,0.08) 0%, transparent 50%), #0a0a0f'
            : 'radial-gradient(ellipse at 20% 0%, rgba(94,53,177,0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 100%, rgba(0,172,193,0.06) 0%, transparent 50%), #f5f5fa',
      }}
    >
      <Box sx={{ position: 'absolute', top: 16, right: 16 }}>
        <IconButton onClick={toggleTheme} size="large" sx={{ color: 'text.primary' }}>
          {mode === 'dark' ? <Sun size={22} /> : <Moon size={22} />}
        </IconButton>
      </Box>

      <Container maxWidth="md" sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', py: 4 }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              mb: 2,
              px: 2,
              py: 0.5,
              borderRadius: 2,
              bgcolor: (t) => (t.palette.mode === 'dark' ? 'rgba(124,77,255,0.15)' : 'rgba(94,53,177,0.12)'),
            }}
          >
            <Newspaper size={28} strokeWidth={1.5} />
            <Typography variant="h5" fontWeight={800} sx={{ letterSpacing: '-0.02em' }}>
              NewsAggregator
            </Typography>
          </Box>
          <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>
            Stay informed. Stay ahead.
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 480, mx: 'auto' }}>
            Your personalized news hub. Discover stories that matter to you, all in one place.
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <AuthCard />
        </Box>

        <Typography variant="caption" color="text.secondary" textAlign="center" sx={{ mt: 4 }}>
          Secure JWT authentication · Your data stays in your control
        </Typography>
      </Container>
    </Box>
  );
};
