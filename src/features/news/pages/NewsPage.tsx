import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Box,
  Typography,
  CircularProgress,
  Alert,
  Paper,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
} from '@mui/material';
import { Search, Filter } from 'lucide-react';
import { NewsCard } from '../components/NewsCard';
import { useThemeMode } from '../../../contexts/ThemeContext';
import type { NewsArticle } from '../../../types/api';

export const NewsPage: React.FC = () => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [filteredArticles, setFilteredArticles] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categories, setCategories] = useState<string[]>([]);
  
  const { mode } = useThemeMode();

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      setIsLoading(true);
      setError(null);
      // Using empty base URL (Vite proxy setup)
      const response = await fetch('/api/news/articles');
      if (!response.ok) {
        throw new Error(`Failed to fetch articles: ${response.statusText}`);
      }
      const data = await response.json();
      const articlesList = Array.isArray(data) ? data : data.articles || [];
      setArticles(articlesList);
      setFilteredArticles(articlesList);

      // Extract unique categories
      const uniqueCategories = Array.from(
        new Set(
          articlesList
            .map((article: NewsArticle) => article.category)
            .filter(Boolean)
        )
      ) as string[];
      setCategories(uniqueCategories);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to fetch articles';
      setError(errorMessage);
      console.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let filtered = articles;

    // Apply category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((article) => article.category === selectedCategory);
    }

    // Apply search filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (article) =>
          article.title.toLowerCase().includes(term) ||
          article.description?.toLowerCase().includes(term)
      );
    }

    setFilteredArticles(filtered);
  }, [searchTerm, selectedCategory, articles]);

  const handleReadMore = (article: NewsArticle) => {
    console.log('Read more:', article);
    // TODO: Navigate to article detail page or open modal
  };

  const handleBookmark = (articleId: number) => {
    console.log('Bookmarked:', articleId);
    // TODO: Call bookmark API
  };

  const handleLike = (articleId: number) => {
    console.log('Liked:', articleId);
    // TODO: Call like API
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header Section */}
      <Box sx={{ mb: 5 }}>
        <Typography
          variant="h3"
          component="h1"
          sx={{
            fontWeight: 700,
            mb: 1,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            color: mode === 'dark' ? 'text.primary' : 'inherit',
          }}
        >
          Latest News
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'text.secondary',
            mb: 3,
          }}
        >
          Stay updated with the latest articles from your favorite sources
        </Typography>

        {/* Filters Section */}
        <Paper
          elevation={0}
          sx={{
            p: 2.5,
            backgroundColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : '#f8f9fa',
            border: `1px solid ${mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : '#e9ecef'}`,
            borderRadius: 2,
          }}
        >
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            {/* Search Box */}
            <TextField
              fullWidth
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              size="small"
              slotProps={{
                input: {
                  startAdornment: <Search size={20} style={{ marginRight: 8 }} />,
                },
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  backgroundColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'white',
                  color: mode === 'dark' ? 'white' : 'inherit',
                  '& fieldset': {
                    borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : '#ccc',
                  },
                  '&:hover fieldset': {
                    borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.3)' : '#999',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#667eea',
                  },
                },
                '& .MuiOutlinedInput-input': {
                  color: mode === 'dark' ? 'white' : 'inherit',
                  '&::placeholder': {
                    color: mode === 'dark' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.5)',
                    opacity: 1,
                  },
                },
                '& .MuiOutlinedInput-input:autofill': {
                  WebkitBoxShadow: `0 0 0 1000px ${
                    mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'white'
                  } inset !important`,
                  WebkitTextFillColor: mode === 'dark' ? 'white !important' : 'inherit',
                },
              }}
            />

            {/* Category Filter */}
            <FormControl
              size="small"
              sx={{
                minWidth: 180,
                backgroundColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'white',
                borderRadius: 1,
                '& .MuiOutlinedInput-root': {
                  color: mode === 'dark' ? 'white' : 'inherit',
                  '& fieldset': {
                    borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : '#ccc',
                  },
                  '&:hover fieldset': {
                    borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.3)' : '#999',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#667eea',
                  },
                },
                '& .MuiInputLabel-root': {
                  color: mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'inherit',
                  '&.Mui-focused': {
                    color: '#667eea',
                  },
                },
              }}
            >
              <InputLabel>Category</InputLabel>
              <Select
                value={selectedCategory}
                label="Category"
                onChange={(e) => setSelectedCategory(e.target.value)}
                startAdornment={<Filter size={18} style={{ marginRight: 8 }} />}
                sx={{
                  color: mode === 'dark' ? 'white' : 'inherit',
                  '& .MuiSvgIcon-root': {
                    color: mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'inherit',
                  },
                  '& .MuiList-root': {
                    backgroundColor: mode === 'dark' ? '#1a1a1f' : 'white',
                  },
                }}
              >
                <MenuItem value="all">All Categories</MenuItem>
                {categories.map((category) => (
                  <MenuItem key={category} value={category}>
                    {category}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Reset Button */}
            <Button
              variant="outlined"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              sx={{
                color: '#667eea',
                borderColor: '#667eea',
                backgroundColor: mode === 'dark' ? 'rgba(102, 126, 234, 0.1)' : 'transparent',
                '&:hover': {
                  backgroundColor: 'rgba(102, 126, 234, 0.15)',
                  borderColor: '#667eea',
                },
              }}
            >
              Reset Filters
            </Button>
          </Stack>
        </Paper>
      </Box>

      {/* Error State */}
      {error && (
        <Alert
          severity="error"
          sx={{
            mb: 3,
            backgroundColor: mode === 'dark' ? 'rgba(244, 67, 54, 0.1)' : 'inherit',
            color: mode === 'dark' ? '#ff6b6b' : 'inherit',
            '& .MuiAlert-icon': {
              color: mode === 'dark' ? '#ff6b6b' : 'inherit',
            },
          }}
          onClose={() => setError(null)}
        >
          {error}
        </Alert>
      )}

      {/* Loading State */}
      {isLoading ? (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: 400,
          }}
        >
          <Box sx={{ textAlign: 'center' }}>
            <CircularProgress
              sx={{
                color: '#667eea',
                mb: 2,
              }}
            />
            <Typography
              sx={{
                color: mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'text.secondary',
              }}
            >
              Loading articles...
            </Typography>
          </Box>
        </Box>
      ) : filteredArticles.length === 0 ? (
        // Empty State
        <Box
          sx={{
            backgroundColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : '#f8f9fa',
            borderRadius: 2,
            border: `2px dashed ${mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : '#dee2e6'}`,
            p: 4,
            textAlign: 'center',
          }}
        >
          <Typography
            variant="h6"
            sx={{
              mb: 1,
              fontWeight: 600,
              color: mode === 'dark' ? 'white' : 'inherit',
            }}
          >
            No articles found
          </Typography>
          <Typography
            sx={{
              color: mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'text.secondary',
              mb: 2,
            }}
          >
            Try adjusting your search or filters
          </Typography>
          <Button
            variant="contained"
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
            }}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              textTransform: 'none',
              fontWeight: 600,
              '&:hover': {
                opacity: 0.9,
              },
            }}
          >
            Clear Filters
          </Button>
        </Box>
      ) : (
        // Articles Grid
        <Box>
          {/* Results Count */}
          <Typography
            variant="body2"
            sx={{
              mb: 2,
              fontWeight: 500,
              color: mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'text.secondary',
            }}
          >
            Showing {filteredArticles.length} of {articles.length} articles
          </Typography>

          {/* Grid Layout - 4 Columns */}
          <Grid container spacing={3}>
            {filteredArticles.map((article) => (
              <Grid
                key={article.id}
                sx={{ gridColumn: { xs: 'span 12', sm: 'span 6', lg: 'span 3' } }}
              >
                <NewsCard
                  article={article}
                  onReadMore={handleReadMore}
                  onBookmark={handleBookmark}
                  onLike={handleLike}
                />
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Container>
  );
};
