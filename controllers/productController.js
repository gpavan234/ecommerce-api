import Product from "../models/productModel.js";

// Add Product
export const createProduct = async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save();
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get All Products
export const getProducts = async (req, res) => {
    const products = await Product.find();
    res.json(products);
}

// Get Product by ID
export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });
          res.json(product);
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// Update Product
export const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!product) return res.status(404).json({ message: "Product not found" })
        res.json(product)
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

// Delete Product
export const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.json({
            message:
                "Product deleted"
        })
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}