import mongoose from 'mongoose';

const stockOutSchema = mongoose.Schema(
  {
    part: { type: mongoose.Schema.Types.ObjectId, ref: 'SparePart', required: true },
    customer: { type: String, required: true },
    quantity: { type: Number, required: true },
    unitPrice: { type: Number, required: true, default: 0 },
    totalPrice: { type: Number, required: true, default: 0 },
    date: { type: Date, required: true },
    receivedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    notes: { type: String },
  },
  { timestamps: true }
);

const StockOut = mongoose.model('StockOut', stockOutSchema);
export default StockOut;
