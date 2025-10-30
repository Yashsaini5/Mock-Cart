const Product = require("../models/product");
const mongoose = require("mongoose");
 
const fetchAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = { fetchAllProducts}