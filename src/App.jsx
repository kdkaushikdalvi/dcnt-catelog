import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CatalogProvider } from './context/CatalogContext';
import { ImageProvider } from './context/ImageContext';
import { ToastProvider } from './components/Toast';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import ProductCatalog from './pages/ProductCatalog';
import BatteryModels from './pages/BatteryModels';
import CatalogEditor from './pages/CatalogEditor';
import DesignSettings from './pages/DesignSettings';
import ExportCatalog from './pages/ExportCatalog';

export default function App() {
  return (
    <ImageProvider>
      <CatalogProvider>
        <ToastProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<DashboardLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="catalog" element={<ProductCatalog />} />
                <Route path="models" element={<BatteryModels />} />
                <Route path="pages" element={<CatalogEditor />} />
                <Route path="pages/:pageNumber" element={<CatalogEditor />} />
                <Route path="settings" element={<DesignSettings />} />
                <Route path="export" element={<ExportCatalog />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </CatalogProvider>
    </ImageProvider>
  );
}
