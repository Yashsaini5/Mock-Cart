const Cart = require("../models/cart");

const fetchingCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: "mock-user" }).populate("items.productId")
    const items = (cart?.items || []).map((i) => ({
      id: i.productId._id,
      name: i.productId.name,
      price: i.productId.price,
      quantity: i.quantity,
      image: i.productId.image,
    }));
    // const total = items.reduce((s, it) => s + it.price * it.quantity, 0);
    res.json( items );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const addingToCart = async (req, res) => {
  const { productId, qty = 1 } = req.body;

  try {
    const cart = await Cart.findOneAndUpdate(
      { userId: "mock-user", "items.productId": productId },
      { $inc: { "items.$.quantity": qty } },
      { new: true }
    );

    if (
      !cart ||
      !cart.items.find((i) => i.productId.toString() === productId)
    ) {
      await Cart.updateOne(
        { userId: "mock-user" },
        { $push: { items: { productId, quantity: qty } } },
        { upsert: true }
      );
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const cartItemUpdatation = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const userId = "mock-user";

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ error: "Cart not found" });

    const itemIndex = cart.items.findIndex(
      (item) => item.productId.toString() === productId
    );

    if (itemIndex === -1)
      return res.status(404).json({ error: "Item not in cart" });

    if (quantity <= 0) {
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = quantity;
    }

    await cart.save();

    const updatedCart = await Cart.findOne({ userId }).populate("items.productId");
    res.status(200).json({ items: updatedCart.items });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const cartItemDeletion = async (req, res) => {
  const { productId } = req.body; 

  try {
    await Cart.updateOne(
      { userId: "mock-user" },
      { $pull: { items: { productId } } }
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const handleCheckout = async (req, res) => {
  try {
    const { customer, cartItems } = req.body;

    if (!customer || !cartItems?.length) {
      return res.status(400).json({ error: "Missing required data" });
    }

    // calculate total
    const total = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    // clear user cart (mock user for now)
    await Cart.updateOne({ userId: "mock-user" }, { $set: { items: [] } });

    // create mock receipt
    const receipt = {
      customer,
      total,
      orderId: "ORD" + Math.floor(Math.random() * 1000000),
      itemCount: cartItems.length,
      timestamp: new Date().toISOString(),
    };

    res.status(200).json(receipt);
  } catch (err) {
    console.error("Checkout error:", err);
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  addingToCart,
  fetchingCart,
 cartItemUpdatation,
  cartItemDeletion,
  handleCheckout
};
