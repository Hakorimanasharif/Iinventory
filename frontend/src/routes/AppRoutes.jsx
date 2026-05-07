import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx";
import Login from "../pages/auth/Login.jsx";
import Register from "../pages/auth/Register.jsx";
import Dashboard from "../pages/dashboard/Dashboard.jsx";
import SpareParts from "../pages/spareparts/SpareParts.jsx";
import AddSparePart from "../pages/spareparts/AddSparePart.jsx";
import EditSparePart from "../pages/spareparts/EditSparePart.jsx";
import StockIn from "../pages/stockin/StockIn.jsx";
import StockOut from "../pages/stockout/StockOut.jsx";
import Reports from "../pages/reports/Reports.jsx";
import Users from "../pages/users/Users.jsx";
import Settings from "../pages/settings/Settings.jsx";
import Categories from "../pages/spareparts/Categories.jsx";
import { useAuth } from "../hooks/useAuth";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

export default function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register />} />

      {/* Protected Layout Routes */}
      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/spareparts" element={<SpareParts />} />
        <Route path="/spareparts/add" element={<AddSparePart />} />
        <Route path="/spareparts/edit/:id" element={<EditSparePart />} />
        <Route path="/spareparts/categories" element={<Categories />} />
        <Route path="/stockin" element={<StockIn />} />
        <Route path="/stockout" element={<StockOut />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/users" element={<Users />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      {/* Default Redirects */}
      <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
