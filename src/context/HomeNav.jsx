import { createContext, useCallback, useContext, useMemo, useState } from 'react';

/**
 * In-page navigation for the single home page: scrolling to sections and
 * choosing which catalog page the editor section shows.
 */
const HomeNavContext = createContext(null);

export const SECTIONS = [
  { id: 'overview', label: 'Overview', subtitle: 'Overview of the Low Voltage Battery Pack catalog' },
  { id: 'editor', label: 'Page Editor', subtitle: 'Visual editor for each catalog page' },
  { id: 'models', label: 'Battery Models', subtitle: 'Add, edit and assign battery products' },
  { id: 'settings', label: 'Design Settings', subtitle: 'Branding, colours and page format' },
  { id: 'export', label: 'Export', subtitle: 'PDF, PNG and print output' },
  { id: 'catalog', label: 'Full Catalog', subtitle: 'Read-through of the complete catalog' },
];

export function HomeNavProvider({ children }) {
  const [editorPage, setEditorPage] = useState(1);

  const goTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const editPage = useCallback(
    (n) => {
      setEditorPage(n);
      goTo('editor');
    },
    [goTo],
  );

  const value = useMemo(() => ({ editorPage, setEditorPage, goTo, editPage }), [editorPage, goTo, editPage]);
  return <HomeNavContext.Provider value={value}>{children}</HomeNavContext.Provider>;
}

export function useHomeNav() {
  const ctx = useContext(HomeNavContext);
  if (!ctx) throw new Error('useHomeNav must be used inside HomeNavProvider');
  return ctx;
}
