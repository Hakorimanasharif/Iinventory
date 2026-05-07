import { createContext, useMemo, useState, useCallback } from "react";
import api from "../api/axios";

const ProductContext = createContext(null);

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [stockInHistory, setStockInHistory] = useState([]);
  const [stockOutHistory, setStockOutHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const [partsRes, inRes, outRes, catRes] = await Promise.all([
        api.get("/spareparts"),
        api.get("/stockin"),
        api.get("/stockout"),
        api.get("/categories")
      ]);
      setProducts(partsRes.data);
      setStockInHistory(inRes.data);
      setStockOutHistory(outRes.data);
      setCategories(catRes.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createProduct = async (formData) => {
    const { data } = await api.post("/spareparts", formData);
    setProducts((prev) => [...prev, data]);
  };

  const updateProduct = async (id, formData) => {
    const { data } = await api.put(`/spareparts/${id}`, formData);
    setProducts((prev) => prev.map((p) => (p._id === id ? data : p)));
  };

  const deleteProduct = async (id) => {
    await api.delete(`/spareparts/${id}`);
    setProducts((prev) => prev.filter((p) => p._id !== id));
  };

  const addStockIn = async (stockInData) => {
    await api.post("/stockin", stockInData);
    fetchProducts(); // Refresh products to get updated stock
  };

  const addStockOut = async (stockOutData) => {
    await api.post("/stockout", stockOutData);
    fetchProducts();
  };

  const updateStockOut = async (id, stockOutData) => {
    await api.put(`/stockout/${id}`, stockOutData);
    fetchProducts();
  };

  const deleteStockOut = async (id) => {
    await api.delete(`/stockout/${id}`);
    fetchProducts();
  };

  const getReport = async () => {
    const { data } = await api.get("/reports");
    return data;
  };

  const deleteCategory = async (id) => {
    await api.delete(`/categories/${id}`);
    setCategories((prev) => prev.filter((c) => c._id !== id));
  };

  const createCategory = async (categoryData) => {
    const { data } = await api.post("/categories", categoryData);
    setCategories((prev) => [...prev, data]);
  };

  const value = useMemo(
    () => ({
      products,
      categories,
      stockInHistory,
      stockOutHistory,
      loading,
      error,
      fetchProducts,
      createProduct,
      updateProduct,
      deleteProduct,
      addStockIn,
      addStockOut,
      updateStockOut,
      deleteStockOut,
      getReport,
      createCategory,
      deleteCategory,
    }),
    [products, categories, loading, error, fetchProducts]
  );

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
}

export { ProductContext };
