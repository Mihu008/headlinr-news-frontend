import React, { useState } from 'react';
import { Box, Paper, Tabs, Tab, Typography } from '@mui/material';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';

export const AuthCard: React.FC = () => {
  const [tab, setTab] = useState(0);

  return (
    <Paper
      elevation={8}
      sx={{
        p: 4,
        borderRadius: 3,
        maxWidth: 420,
        width: '100%',
        background: (t) =>
          t.palette.mode === 'dark'
            ? 'linear-gradient(145deg, rgba(26,26,40,0.95) 0%, rgba(18,18,26,0.98) 100%)'
            : 'linear-gradient(145deg, rgba(255,255,255,0.98) 0%, rgba(250,250,255,0.99) 100%)',
        backdropFilter: 'blur(12px)',
      }}
    >
      <Typography variant="h5" fontWeight={700} gutterBottom textAlign="center">
        {tab === 0 ? 'Welcome back' : 'Join HeadLinr NewsAggregator'}
      </Typography>
      <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mb: 2 }}>
        {tab === 0 ? 'Sign in to access your personalized news feed' : 'Create an account to get started'}
      </Typography>

      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        variant="fullWidth"
        sx={{ mb: 3, '& .MuiTab-root': { fontWeight: 600 } }}
      >
        <Tab label="Sign In" />
        <Tab label="Create Account" />
      </Tabs>

      <Box sx={{ minHeight: 280 }}>
        {tab === 0 ? (
          <LoginForm onSwitchToRegister={() => setTab(1)} />
        ) : (
          <RegisterForm onSwitchToLogin={() => setTab(0)} />
        )}
      </Box>
    </Paper>
  );
};
