const service = require('../service/product.service');

// CREATE
const createProduct = async (req, res) => {
  try {
    const product = await service.createProduct(req.body, req.user);
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL
const getProducts = async (req, res) => {
  try {
    const products = await service.getProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET BY ID
const getProduct = async (req, res) => {
  try {
    const product = await service.getProductById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
const updateProduct = async (req, res) => {
  try {
    const product = await service.updateProduct(
      req.params.id,
      req.body,
      req.user
    );

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE
const deleteProduct = async (req, res) => {
  try {
    await service.deleteProduct(req.params.id, req.user);

    res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CATEGORY
const getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const products = await service.getProductsByCategory(category);

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
};