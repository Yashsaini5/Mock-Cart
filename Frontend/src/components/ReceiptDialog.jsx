import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Box,
  Divider,
  Avatar,
  Stack,
  Paper,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

export default function ReceiptDialog({ open, onClose, receipt }) {
  if (!receipt) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          p: 1,
          background: "linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)",
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: 1,
          pb: 0,
        }}
      >
        <Avatar
          sx={{
            bgcolor: "success.main",
            width: 60,
            height: 60,
            mb: 1,
            boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
          }}
        >
          <CheckCircleIcon fontSize="large" />
        </Avatar>
        <Typography component="div" variant="h6" sx={{ fontWeight: 600 }}>
          Order Placed Successfully
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Thank you{receipt.customer?.name ? `, ${receipt.customer.name}` : ""}!
        </Typography>
      </DialogTitle>

      <DialogContent>
        <Paper
          elevation={0}
          sx={{
            mt: 2,
            p: 2,
            borderRadius: 2,
            bgcolor: "#fff",
            boxShadow: "0 1px 6px rgba(0,0,0,0.05)",
          }}
        >
          <Stack spacing={1}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              Order Details
            </Typography>
            <Divider sx={{ my: 1 }} />

            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                Order ID:
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {receipt.orderId}
              </Typography>
            </Stack>

            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                Total:
              </Typography>
              <Typography
                variant="body2"
                sx={{ fontWeight: 600, color: "primary.main" }}
              >
                ₹{receipt.total.toFixed(2)}
              </Typography>
            </Stack>

            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                Date:
              </Typography>
              <Typography variant="body2">
                {new Date(receipt.timestamp).toLocaleString()}
              </Typography>
            </Stack>
          </Stack>
        </Paper>

        <Typography
          variant="body2"
          sx={{ mt: 3, textAlign: "center", color: "text.secondary" }}
        >
          A receipt has been sent to{" "}
          <strong>{receipt.customer?.email || "your email"}</strong>{" "}
          (simulated).
        </Typography>
      </DialogContent>

      <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
        <Button
          onClick={onClose}
          variant="contained"
          color="primary"
          sx={{
            px: 4,
            borderRadius: 2,
            textTransform: "none",
            fontWeight: 600,
            boxShadow: "0 3px 8px rgba(25,118,210,0.3)",
          }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
