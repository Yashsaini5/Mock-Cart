import React from 'react';
import { Card, CardMedia, CardContent, Typography, Button } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

export default function ProductCard({ product, onAdd }) {
  return (
    <Card
      elevation={0}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 2,
        bgcolor: 'white',
        overflow: 'hidden',
        border: '1px solid',
        borderColor: 'grey.100',
        '&:hover': {
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
          scale: '1.02',
          transition: 'all 0.1s ease-in-out',
        },
      }}
    >
      {product.image && (
        <CardMedia
          component="img"
          height="260"
          image={product.image}
          alt={product.name}
          sx={{
            objectFit: 'cover',
            borderBottom: '1px solid',
            borderColor: 'grey.100',
          }}
        />
      )}
      <CardContent sx={{ flexGrow: 1, p: 3 }}>
        <Typography
          gutterBottom
          variant="h6"
          sx={{
            fontWeight: 600,
            fontSize: '1.1rem',
            mb: 1,
          }}
        >
          {product.name}
        </Typography>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: 'primary.main',
            mb: 2,
          }}
        >
          ₹{product.price.toFixed(2)}
        </Typography>
        {product.description && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 3,
              lineHeight: 1.6,
            }}
          >
            {product.description}
          </Typography>
        )}
        <Button
          fullWidth
          variant="contained"
          onClick={onAdd}
          startIcon={<ShoppingCartIcon />}
          sx={{
            py: 1.5,
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: 2,
            boxShadow: 'none',
            '&:hover': {
              boxShadow: 'none',
              background: 'primary.dark',
            },
          }}
        >
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
}
