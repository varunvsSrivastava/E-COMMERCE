const productModel = require("../models/product");
const sellerModel = require("../models/seller");
const orderModel = require("../models/order");

const addProductController = async (req, res) => {
    try {
        const required = ['name','description','category','imageUrl','price','count'];
        const missing = required.filter(f => !(f in req.body) || req.body[f] === '' || req.body[f] === null || req.body[f] === undefined);
        if (missing.length > 0) {
            return res.status(400).send({ success: false, message: `Missing required fields: ${missing.join(', ')}` });
        }

        const product = new productModel({ ...req.body, sellerId: req.body.userId });
        await product.save();
        res.status(201).send({ success: true, message: 'created new product', product });
    }
    catch (error) {
        console.log('addProductController error:', error);
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(e => e.message);
            return res.status(400).send({ success: false, message: messages.join(', '), errors: error.errors });
        }
        res.status(500).send({ success: false, message: 'Error adding product', error });
    }
}

const getAllSellerproductsController = async (req, res) => {
    try {
        const products = await productModel.find({ sellerId: req.body.userId });
        res.status(200).send({ success: true, message: `All new products of the seller:${req.body.userId}`, products })
    }
    catch (error) {
        console.log(error);
        res.status(500).send({ success: false, message: 'Error fetching all products', error });
    }
}

const deleteProductController = async (req, res) => {
    try {
        const product = await productModel.findOne({ _id: req.body.productId });
        if (!product) {
            return res.status(404).send({ success: false, message: 'Product not found' });
        }

        const ownerId = product.sellerId && product.sellerId.toString ? product.sellerId.toString() : String(product.sellerId);
        const requesterId = req.body.userId && req.body.userId.toString ? req.body.userId.toString() : String(req.body.userId);
        if (ownerId !== requesterId) {
            return res.status(401).send({ success: false, message: 'Not authorised to delete this product' });
        }
        await productModel.findByIdAndDelete(req.body.productId);
        res.status(200).send({ success: true, message: 'Deleted product' })
    }
    catch (error) {
        console.log(error);
        res.status(500).send({ success: false, message: 'Error deleting product', error });
    }
}

const editProductController = async (req, res) => {
    try {
        const product = await productModel.findOne({ _id: req.body.productId });
        if (!product) {
            return res.status(404).send({ success: false, message: 'Product not found' });
        }
        // authorize: ensure authenticated seller owns the product
        const ownerId = product.sellerId && product.sellerId.toString ? product.sellerId.toString() : String(product.sellerId);
        const requesterId = req.body.userId && req.body.userId.toString ? req.body.userId.toString() : String(req.body.userId);
        if (ownerId !== requesterId) {
            return res.status(401).send({ success: false, message: 'Not authorised to edit this product' });
        }
        // run validators on update
        await productModel.findByIdAndUpdate(req.body.productId, { ...req.body.productData }, { runValidators: true, new: true });
        res.status(200).send({ success: true, message: 'product updated' });
    }
    catch (error) {
        console.log(error);
        res.status(500).send({ success: false, message: 'Error updating product', error });
    }
}

const getSellerOrdersController = async (req, res) => {
    try {
        console.log('getSellerOrders called, userId:', req.body.userId);
        // Get all product IDs for this seller
        const sellerProducts = await productModel.find({ sellerId: req.body.userId });
        console.log('Seller products found:', sellerProducts.length);
        const productIds = sellerProducts.map(p => p._id.toString());
        console.log('Product IDs:', productIds);
        
        // Find orders that contain any of these products
        const orders = await orderModel.find({
            'items.productId': { $in: productIds }
        }).sort({ createdAt: -1 });
        
        console.log('Orders found:', orders.length);
        res.status(200).send({ success: true, message: 'Seller orders fetched', orders });
    }
    catch (error) {
        console.log('Error in getSellerOrdersController:', error);
        res.status(500).send({ success: false, message: 'Error fetching orders', error });
    }
}

const updateOrderStatusController = async (req, res) => {
    try {
        const { orderId, status } = req.body;
        
        // Verify the order contains products from this seller
        const order = await orderModel.findById(orderId);
        if (!order) {
            return res.status(404).send({ success: false, message: 'Order not found' });
        }
        
        const sellerProducts = await productModel.find({ sellerId: req.body.userId });
        const productIds = sellerProducts.map(p => p._id.toString());
        
        const hasSellerProduct = order.items.some(item => productIds.includes(item.productId));
        if (!hasSellerProduct) {
            return res.status(403).send({ success: false, message: 'Not authorized to update this order' });
        }
        
        await orderModel.findByIdAndUpdate(orderId, { status });
        res.status(200).send({ success: true, message: 'Order status updated' });
    }
    catch (error) {
        console.log(error);
        res.status(500).send({ success: false, message: 'Error updating order status', error });
    }
}

module.exports = {
    addProductController,
    getAllSellerproductsController,
    deleteProductController,
    editProductController,
    getSellerOrdersController,
    updateOrderStatusController
}