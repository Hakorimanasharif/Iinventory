import mongoose from 'mongoose';

const sparePartSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    sku: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    price: { type: Number, required: true, default: 0 },
    stock: { type: Number, required: true, default: 0 },
    minStock: { type: Number, required: true, default: 5 },
    description: { type: String },
  },
  { timestamps: true }
);

// Generate random SKU before validation if not provided
sparePartSchema.pre('validate', async function () {
  if (!this.sku || this.sku.trim() === '') {
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let result = '';
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    this.sku = `SP-${result}`;
  }
});

const SparePart = mongoose.model('SparePart', sparePartSchema);
export default SparePart;
