import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ProductCatalog from './pages/product-catalog';
import InventoryReports from './pages/inventory-reports';
import ProductDetails from './pages/product-details';
import SalesRegistration from './pages/sales-registration';
import MultiStoreDashboard from './pages/multi-store-dashboard';
import StoreManagement from './pages/store-management';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<InventoryReports />} />
        <Route path="/product-catalog" element={<ProductCatalog />} />
        <Route path="/inventory-reports" element={<InventoryReports />} />
        <Route path="/product-details" element={<ProductDetails />} />
        <Route path="/sales-registration" element={<SalesRegistration />} />
        <Route path="/multi-store-dashboard" element={<MultiStoreDashboard />} />
        <Route path="/store-management" element={<StoreManagement />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
