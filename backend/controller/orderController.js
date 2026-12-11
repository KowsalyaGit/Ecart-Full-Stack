import orderModel from "../models/orderModel.js";
import productModel from "../models/productModel.js";

export const createOrder = async (req, res) => {
  const cartItems = req.body;
  const amount = Number(
    cartItems.reduce(
      (acc, item) => item.product.price * item.qty + acc,
      0,
    ),
  ).toFixed(2);
  const status = "pending";

  const order = await orderModel.create({ 
    cartItems, 
    amount, 
    status,
    user: req.user._id, 
  });

  for (const item of cartItems) {
    const product = await productModel.findById(item.product._id);
    product.stock = product.stock - item.qty;
    await product.save();
  }

  res.status(200).json({ success: true, order });
};

export const getOrders = async(req, res) => {
  const orders = await orderModel.find({user: req.user._id});
  res.status(200).json({ success: true, orders });
}

export const getAllOrders = async (req, res) => {
  try {
    const orders = await orderModel
      .find()
      .populate("user", "name email");

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch orders",
    });
  }
};


export const updateOrderStatus = async (req, res) => {
  try {
    const order = await orderModel.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    order.status = req.body.status;

    await order.save();

    res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to update order status",
    });
  }
};
