import SparePart from '../models/SparePart.js';
import StockIn from '../models/StockIn.js';
import StockOut from '../models/StockOut.js';

const calculateStock = async (partId) => {
  const stockIn = await StockIn.find({ part: partId });
  const stockOut = await StockOut.find({ part: partId });

  const totalIn = stockIn.reduce((acc, item) => acc + item.quantity, 0);
  const totalOut = stockOut.reduce((acc, item) => acc + item.quantity, 0);

  const finalStock = totalIn - totalOut;

  await SparePart.findByIdAndUpdate(partId, { stock: finalStock });

  return finalStock;
};

export default calculateStock;
