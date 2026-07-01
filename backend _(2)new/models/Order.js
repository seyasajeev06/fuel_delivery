import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  customer: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  fuelType: { type: String, required: true, default: 'Diesel' },
  pricePerLiter: { type: Number, required: true },
  quantity: { type: Number, required: true },
  shippingCharge: { type: Number, required: true, default: 50 },
  gstAmount: { type: Number, required: true },
  amount: { type: Number, required: true }, // Total Bill Amount
  paymentMode: { type: String, default: 'Cash on Delivery (COD)' },
  status: { 
    type: String, 
    enum: ['Pending', 'Assigned', 'Out For Delivery', 'Delivered'], 
    default: 'Pending' 
  },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Order', orderSchema);