import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Paper,
  Card,
  CardContent,
  CardActions,
  useTheme,
  alpha,
} from '@mui/material';
import { Newspaper, TrendingUp, Bookmark } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();

  const quickActions = [
    {
      icon: Newspaper,
      title: 'Latest News',
      description: 'Read the latest articles from various news sources',
      action: () => navigate('/news'),
      color: '#667eea',
    },
    {
      icon: Bookmark,
      title: 'Saved Articles',
      description: 'View your bookmarked articles',
      action: () => navigate('/news'),
      color: '#764ba2',
    },
    {
      icon: TrendingUp,
      title: 'Analytics',
      description: 'View your reading activity and preferences',
      action: () => navigate('/news'),
      color: '#f093fb',
    },
  ];

  return (
    <Container maxWidth="lg">
      {/* Welcome Section */}
      <Box sx={{ py: 4, mb: 4 }}>
        <Typography
          variant="h3"
          component="h1"
          sx={{
            fontWeight: 800,
            mb: 1,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Welcome, {user?.name || 'Guest'}! 👋
        </Typography>
        <Typography 
          variant="body1" 
          color="text.secondary" 
          sx={{ fontSize: '1.1rem', fontWeight: 500 }}
        >
          Stay informed with the latest news from around the world
        </Typography>
      </Box>

      {/* Quick Actions Grid */}
      <Grid container spacing={3} sx={{ mb: 6 }}>
        {quickActions.map((action, index) => {
          const IconComponent = action.icon;
          return (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  backgroundImage: 'none', // Removes MUI's default dark mode elevation overlay
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  border: `1px solid ${theme.palette.divider}`,
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    boxShadow: theme.palette.mode === 'dark' 
                      ? `0 12px 24px ${alpha(action.color, 0.2)}` 
                      : '0 12px 24px rgba(0, 0, 0, 0.1)',
                    borderColor: alpha(action.color, 0.5),
                  },
                }}
              >
                <CardContent sx={{ flex: 1 }}>
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: alpha(action.color, 0.12),
                      mb: 2,
                    }}
                  >
                    <IconComponent size={28} color={action.color} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    {action.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    {action.description}
                  </Typography>
                </CardContent>
                <CardActions sx={{ px: 2, pb: 2 }}>
                  <Button
                    size="small"
                    onClick={action.action}
                    sx={{
                      color: action.color,
                      fontWeight: 700,
                      textTransform: 'none',
                      '&:hover': {
                        backgroundColor: alpha(action.color, 0.08),
                      },
                    }}
                  >
                    Explore →
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Info Section */}
      <Paper
        elevation={0}
        sx={{
          p: 4,
          backgroundColor: theme.palette.mode === 'dark' 
            ? alpha(theme.palette.primary.main, 0.05) 
            : '#f8f9fa',
          border: `1px solid ${theme.palette.divider}`,
          borderRadius: 4,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 1.5 }}>
            Getting Started
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3, maxWidth: '800px' }}>
            This is your personalized news aggregator dashboard. Start exploring the latest articles,
            bookmark your favorites, and customize your preferences to get news that matters to you.
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate('/news')}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              textTransform: 'none',
              fontWeight: 600,
              px: 4,
              py: 1,
              boxShadow: '0 4px 14px 0 rgba(102, 126, 234, 0.39)',
              '&:hover': {
                background: 'linear-gradient(135deg, #5a6fd6 0%, #694291 100%)',
                boxShadow: '0 6px 20px rgba(102, 126, 234, 0.23)',
              },
            }}
          >
            Browse All News Articles
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};