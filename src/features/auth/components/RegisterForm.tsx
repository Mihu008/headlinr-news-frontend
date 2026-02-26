import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  InputAdornment,
  IconButton,
  Alert,
  CircularProgress,
} from '@mui/material';
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';
import type { RegisterRequest } from '../../../types/api';

export const RegisterForm: React.FC<{ onSwitchToLogin: () => void }> = ({ onSwitchToLogin }) => {
  const { register, error, clearError } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<RegisterRequest>({
    name: '',
    email: '',
    password: '',
    role: 'USER',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setLoading(true);
    try {
      await register(form);
    } catch {
      // Error handled in context
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {error && (
        <Alert severity="error" onClose={clearError} sx={{ borderRadius: 2 }}>
          {error}
        </Alert>
      )}
      <TextField
        fullWidth
        label="Full Name"
        value={form.name}
        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
        required
        autoComplete="name"
        inputProps={{ minLength: 2, maxLength: 100 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <User size={20} />
            </InputAdornment>
          ),
        }}
      />
      <TextField
        fullWidth
        label="Email"
        type="email"
        value={form.email}
        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
        required
        autoComplete="email"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Mail size={20} />
            </InputAdornment>
          ),
        }}
      />
      <TextField
        fullWidth
        label="Password"
        type={showPassword ? 'text' : 'password'}
        value={form.password}
        onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
        required
        autoComplete="new-password"
        helperText="At least 6 characters"
        inputProps={{ minLength: 6 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Lock size={20} />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </IconButton>
            </InputAdornment>
          ),
        }}
      />
      <Button
        type="submit"
        variant="contained"
        size="large"
        disabled={loading}
        endIcon={loading ? <CircularProgress size={20} color="inherit" /> : null}
        sx={{ py: 1.5, fontWeight: 600 }}
      >
        {loading ? 'Creating account...' : 'Create Account'}
      </Button>
      <Typography variant="body2" color="text.secondary" textAlign="center">
        Already have an account?{' '}
        <Typography
          component="span"
          onClick={onSwitchToLogin}
          sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
        >
          Sign in
        </Typography>
      </Typography>
    </Box>
  );
};
