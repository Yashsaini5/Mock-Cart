// CartDrawer.jsx
import React, { useEffect, useState } from "react";
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  List,
  ListItem,
  Avatar,
  Divider,
  Button,
  Stack,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useCart } from "../context/CartContext";
import CheckoutDialog from "./CheckoutDialog";
import ReceiptDialog from "./ReceiptDialog";

export default function CartDrawer({
  open = false,
  onClose = () => {},
  items = [],
  onUpdateQuantity = () => {},
  onRemove = () => {},
}) {
  const { cart, setCart, fetchCart } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [form, setForm] = useState({ name: "", email: "" });

  useEffect(() => {
    fetchCart();
  }, [open]);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const handleCheckoutConfirm = (formData) => {
    const payload = {
      customer: formData,
      cartItems: cart,
    };

    fetch(`${backendUrl}/api/checkout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((receiptData) => {
        setReceipt(receiptData);
        setReceiptOpen(true);
        setCheckoutOpen(false);
        setCart([]);
        fetchCart();
      })
      .catch(console.error);
  };

  return (
    <>
      <Drawer
        anchor="right"
        open={open}
        onClose={onClose}
        PaperProps={{
          sx: {
            width: {
              xs: "100%", // full width on extra-small screens (mobile)
              sm: "85%", // 85% width on small screens (tablets)
              md: 380, // fixed width on medium and larger screens
            },
            borderTopLeftRadius: { xs: 16, md: 0 },
            borderBottomLeftRadius: { xs: 16, md: 0 },
          },
        }}
      >
        <Box
          sx={{
            p: 2,
            display: "flex",
            flexDirection: "column",
            height: "100%",
          }}
        >
          {/* Header */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 1,
            }}
          >
            <Typography variant="h6">Your Cart</Typography>
            <IconButton onClick={onClose}>
              <CloseIcon />
            </IconButton>
          </Box>

          <Divider />

          {/* Cart Items */}
          <List sx={{ flexGrow: 1, overflowY: "auto", px: 1 }}>
            {cart.length === 0 ? (
              <Box sx={{ p: 4, textAlign: "center", color: "text.secondary" }}>
                <Typography variant="body1" gutterBottom>
                  🛒 Your cart is empty
                </Typography>
                <Typography variant="body2">
                  Add some products to get started!
                </Typography>
              </Box>
            ) : (
              cart.map((item) => (
                <ListItem
                  key={item.id}
                  sx={{
                    flexDirection: "column",
                    alignItems: "flex-start",
                    bgcolor: "#fafafa",
                    borderRadius: 2,
                    mb: 2,
                    p: 2,
                    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                    },
                  }}
                >
                  {/* Row 1: Image + Name + Delete */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      width: "100%",
                      alignItems: "center",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Avatar
                        variant="rounded"
                        src={item.image}
                        alt={item.name}
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: 2,
                          boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
                        }}
                      />
                      <Box>
                        <Typography
                          variant="subtitle1"
                          sx={{
                            fontWeight: 600,
                            lineHeight: 1.2,
                            fontSize: { xs: "0.9rem", sm: "1rem" },
                          }}
                        >
                          {item.name}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 0.5 }}
                        >
                          Rs {item.price?.toFixed(2)} × {item.quantity}
                        </Typography>
                      </Box>
                    </Box>

                    <IconButton
                      edge="end"
                      aria-label="delete"
                      onClick={() => onRemove(item.id)}
                      sx={{
                        color: "#d32f2f",
                        "&:hover": { bgcolor: "rgba(211,47,47,0.1)" },
                      }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>

                  {/* Row 2: Total and Quantity Controls */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      width: "100%",
                      alignItems: "center",
                      mt: 1.5,
                    }}
                  >
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Total: Rs {(item.price * item.quantity).toFixed(2)}
                    </Typography>

                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="center"
                      sx={{
                        bgcolor: "#f1f1f1",
                        borderRadius: "12px",
                        px: 1,
                        py: 0.5,
                      }}
                    >
                      <IconButton
                        size="small"
                        onClick={() =>
                          onUpdateQuantity(item.id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        sx={{
                          color: "primary.main",
                          "&:hover": { bgcolor: "rgba(25,118,210,0.1)" },
                        }}
                      >
                        <RemoveIcon fontSize="small" />
                      </IconButton>

                      <Typography
                        variant="body2"
                        sx={{
                          minWidth: 20,
                          textAlign: "center",
                          fontWeight: 600,
                        }}
                      >
                        {item.quantity}
                      </Typography>

                      <IconButton
                        size="small"
                        onClick={() =>
                          onUpdateQuantity(item.id, item.quantity + 1)
                        }
                        sx={{
                          color: "primary.main",
                          "&:hover": { bgcolor: "rgba(25,118,210,0.1)" },
                        }}
                      >
                        <AddIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </Box>
                </ListItem>
              ))
            )}
          </List>

          <Divider />

          {/* Footer */}
          <Box sx={{ mt: 2 }}>
            <Typography
              variant="subtitle1"
              sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}
            >
              <span>Total</span> <span>Rs {total.toFixed(2)}</span>
            </Typography>

            <Stack direction="row" spacing={2}>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                disabled={cart.length === 0}
                onClick={() => setCheckoutOpen(true)}
              >
                Checkout
              </Button>
            </Stack>
          </Box>
        </Box>
      </Drawer>

      <CheckoutDialog
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        total={total}
        onConfirm={handleCheckoutConfirm}
      />

      <ReceiptDialog
        open={receiptOpen}
        onClose={() => setReceiptOpen(false)}
        receipt={receipt}
      />
    </>
  );
}
