import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Box,
  IconButton,
  Tooltip,
} from '@mui/material';
import { Bookmark, Heart, MessageCircle } from 'lucide-react';
import type { NewsArticle } from '../../../types/api';

interface NewsCardProps {
  article: NewsArticle;
  onReadMore?: (article: NewsArticle) => void;
  onBookmark?: (articleId: number) => void;
  onLike?: (articleId: number) => void;
}

export const NewsCard: React.FC<NewsCardProps> = ({
  article,
  onReadMore,
  onBookmark,
  onLike,
}) => {
  const [isLiked, setIsLiked] = React.useState(false);
  const [isBookmarked, setIsBookmarked] = React.useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    if (onLike) onLike(article.id);
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    if (onBookmark) onBookmark(article.id);
  };

  const handleReadMore = () => {
    if (onReadMore) onReadMore(article);
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 24px rgba(0, 0, 0, 0.15)',
        },
      }}
    >
      {/* Image Container */}
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          height: 200,
          backgroundColor: '#f0f0f0',
        }}
      >
        {article.imageUrl ? (
          <CardMedia
            component="img"
            height="200"
            image={article.imageUrl}
            alt={article.title}
            sx={{
              objectFit: 'cover',
              transition: 'transform 0.3s ease',
              '&:hover': {
                transform: 'scale(1.05)',
              },
            }}
          />
        ) : (
          <Box
            sx={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            }}
          >
            <Typography variant="h6" sx={{ color: 'white' }}>
              No Image
            </Typography>
          </Box>
        )}

        {/* Category Badge */}
        {article.category && (
          <Box sx={{ position: 'absolute', top: 12, left: 12, zIndex: 1 }}>
            <Chip
              label={article.category}
              size="small"
              sx={{
                backgroundColor: 'rgba(102, 126, 234, 0.9)',
                color: 'white',
                fontWeight: 600,
              }}
            />
          </Box>
        )}

        {/* Published Date */}
        {article.publishedAt && (
          <Box
            sx={{
              position: 'absolute',
              bottom: 12,
              right: 12,
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              color: 'white',
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '0.75rem',
              fontWeight: 600,
            }}
          >
            {formatDate(article.publishedAt)}
          </Box>
        )}
      </Box>

      {/* Content Area */}
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        {/* Source */}
        {article.source && (
          <Typography
            variant="caption"
            sx={{
              color: 'text.secondary',
              fontWeight: 600,
              textTransform: 'uppercase',
              display: 'block',
              mb: 0.5,
            }}
          >
            {article.source}
          </Typography>
        )}

        {/* Title */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            mb: 1,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            lineHeight: 1.4,
            minHeight: '2.8em',
          }}
        >
          {article.title}
        </Typography>

        {/* Description */}
        {article.description && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {article.description}
          </Typography>
        )}
      </CardContent>

      {/* Action Buttons */}
      <CardActions
        sx={{
          pt: 0,
          justifyContent: 'space-between',
          borderTop: '1px solid #eee',
        }}
      >
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Tooltip title="Like">
            <IconButton
              size="small"
              onClick={handleLike}
              sx={{
                color: isLiked ? '#667eea' : 'text.secondary',
              }}
            >
              <Heart size={18} fill={isLiked ? '#667eea' : 'none'} />
            </IconButton>
          </Tooltip>

          <Tooltip title="Bookmark">
            <IconButton
              size="small"
              onClick={handleBookmark}
              sx={{
                color: isBookmarked ? '#667eea' : 'text.secondary',
              }}
            >
              <Bookmark size={18} fill={isBookmarked ? '#667eea' : 'none'} />
            </IconButton>
          </Tooltip>

          <Tooltip title="Comment">
            <IconButton size="small" sx={{ color: 'text.secondary' }}>
              <MessageCircle size={18} />
            </IconButton>
          </Tooltip>
        </Box>

        <Button
          size="small"
          onClick={handleReadMore}
          sx={{
            color: '#667eea',
            fontWeight: 600,
            textTransform: 'none',
            '&:hover': {
              backgroundColor: 'rgba(102, 126, 234, 0.08)',
            },
          }}
        >
          Read More →
        </Button>
      </CardActions>
    </Card>
  );
};
