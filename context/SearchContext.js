'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

const SearchContext = createContext();

export function SearchProvider({ children }) {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const pathname = usePathname();

  // Initialize search query from URL on client mount and pathname changes
  useEffect(() => {
    const handleUrlChange = () => {
      const params = new URLSearchParams(window.location.search);
      const query = params.get('search') || '';
      setSearchQuery(query);
    };

    handleUrlChange();
    
    window.addEventListener('popstate', handleUrlChange);
    return () => window.removeEventListener('popstate', handleUrlChange);
  }, [pathname]);

  const normalizedPath = (pathname || '/').replace(/\/+$/, '') || '/';
  const isInlineSearchPage = normalizedPath === '/' || normalizedPath === '/tools';

  const handleSearchChange = (query) => {
    setSearchQuery(query);

    // Stay on the current page for both "/" and "/tools/" so filters and context are preserved
    if (isInlineSearchPage) {
      const params = new URLSearchParams(window.location.search);
      if (query) {
        params.set('search', query);
      } else {
        params.delete('search');
      }
      const basePath = normalizedPath === '/' ? '/' : '/tools/';
      const newUrl = params.toString() ? `${basePath}?${params.toString()}` : basePath;
      window.history.replaceState({ ...window.history.state, as: newUrl, url: newUrl }, '', newUrl);
    } else {
      // From non-listing pages (blog, about, tool detail), navigate to home with search query
      const params = new URLSearchParams();
      if (query) {
        params.set('search', query);
      }
      router.push(params.toString() ? `/?${params.toString()}` : '/');
    }
  };

  return (
    <SearchContext.Provider value={{ searchQuery, setSearchQuery: handleSearchChange }}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
}
