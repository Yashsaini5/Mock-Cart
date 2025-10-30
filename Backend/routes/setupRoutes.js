const express = require("express");
const productRoutes = require("./productRouter");
const cartRoutes = require("./cartRouter")

const setupRoutes = (app) => {
  app.use("/api/products", productRoutes);

  app.use("/api", cartRoutes);
};

module.exports = setupRoutes;