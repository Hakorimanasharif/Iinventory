import mongoose from 'mongoose';

const stockInSchema = mongoose.Schema(
  {
    part: { type: mongoose.Schema.Types.ObjectId, ref: 'SparePart', required: true },
    quantity: { type: Number, required: true },
    supplier: { type: String, required: true },
    receivedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const StockIn = mongoose.model('StockIn', stockInSchema);
export default StockIn;
