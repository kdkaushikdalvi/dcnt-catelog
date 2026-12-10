import { CatalogProvider } from './context/CatalogContext';
import { ImageProvider } from './context/ImageContext';
import CatalogPages from './pages/CatalogPages';

export default function App() {
  return (
    <ImageProvider>
      <CatalogProvider>
        <CatalogPages />
      </CatalogProvider>
    </ImageProvider>
  );
}
