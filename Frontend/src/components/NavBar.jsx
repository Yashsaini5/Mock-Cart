import React from 'react';
import { AppBar, Toolbar, Typography, IconButton, Badge, Container } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useCart } from "../context/CartContext";

export default function NavBar() {
  const { itemCount, setDrawerOpen } = useCart();
  return (
    <AppBar position="sticky" color="inherit" elevation={2}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="h6" component="div" sx={{ fontWeight: 700 }}>
            Mock Cart
          </Typography>
          <IconButton color="primary" onClick={() => setDrawerOpen(true)} aria-label="open cart">
            <Badge badgeContent={itemCount} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
