const express = require("express")
const router = express.Router();
const {addingToCart, fetchingCart, cartItemUpdatation, cartItemDeletion, handleCheckout} = require("../controllers/cartController")

router.post("/cart", addingToCart)

router.get("/cart", fetchingCart)

router.put("/cart/update", cartItemUpdatation)

router.delete(`/cart/remove`, cartItemDeletion)

router.post("/checkout", handleCheckout);

module.exports = router