import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

// Public Pages
import HomePage from "./pages/HomePage";
import InventoryPage from "./pages/InventoryPage";
import VehicleDetailPage from "./pages/VehicleDetailPage";
import ContactPage from "./pages/ContactPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

// Dashboard Pages
import ClientDashboard from "./pages/ClientDashboard";
import ClientProfile from "./pages/ClientProfile";
import ClientFavorites from "./pages/ClientFavorites";
import ClientInquiries from "./pages/ClientInquiries";

// Admin Pages
import AdminDashboard from "./pages/AdminDashboard";
import AdminVehicles from "./pages/AdminVehicles";
import AdminVehicleForm from "./pages/AdminVehicleForm";
import AdminUsers from "./pages/AdminUsers";
import AdminInquiries from "./pages/AdminInquiries";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/inventory" element={<InventoryPage />} />
        <Route path="/vehicles/:id" element={<VehicleDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Client Dashboard */}
        <Route path="/dashboard" element={
          <ProtectedRoute roles={['client']}>
            <ClientDashboard />
          </ProtectedRoute>
        } />
        <Route path="/dashboard/profile" element={
          <ProtectedRoute roles={['client']}>
            <ClientProfile />
          </ProtectedRoute>
        } />
        <Route path="/dashboard/favorites" element={
          <ProtectedRoute roles={['client']}>
            <ClientFavorites />
          </ProtectedRoute>
        } />
        <Route path="/dashboard/inquiries" element={
          <ProtectedRoute roles={['client']}>
            <ClientInquiries />
          </ProtectedRoute>
        } />

        {/* Admin Panel */}
        <Route path="/admin" element={
          <ProtectedRoute roles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/vehicles" element={
          <ProtectedRoute roles={['admin']}>
            <AdminVehicles />
          </ProtectedRoute>
        } />
        <Route path="/admin/vehicles/new" element={
          <ProtectedRoute roles={['admin']}>
            <AdminVehicleForm />
          </ProtectedRoute>
        } />
        <Route path="/admin/vehicles/:id/edit" element={
          <ProtectedRoute roles={['admin']}>
            <AdminVehicleForm />
          </ProtectedRoute>
        } />
        <Route path="/admin/users" element={
          <ProtectedRoute roles={['admin']}>
            <AdminUsers />
          </ProtectedRoute>
        } />
        <Route path="/admin/inquiries" element={
          <ProtectedRoute roles={['admin']}>
            <AdminInquiries />
          </ProtectedRoute>
        } />
      </Route>
    </Routes>
  );
}

export default App;