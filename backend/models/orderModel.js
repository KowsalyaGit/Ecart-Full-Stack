import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  cartItems: Array,
  amount: String,
  status: String,

  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User"
  },
  
},
{
  timestamps: true,
});

const orderModel = mongoose.model("Order", orderSchema);

export default orderModel;
