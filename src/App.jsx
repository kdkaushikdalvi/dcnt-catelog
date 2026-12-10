import { CatalogProvider } from './context/CatalogContext';
import { ImageProvider } from './context/ImageContext';
import { HomeNavProvider } from './context/HomeNav';
import { ToastProvider } from './components/Toast';
import Home from './pages/Home';

export default function App() {
  return (
    <ImageProvider>
      <CatalogProvider>
        <ToastProvider>
          <HomeNavProvider>
            <Home />
          </HomeNavProvider>
        </ToastProvider>
      </CatalogProvider>
    </ImageProvider>
  );
}
