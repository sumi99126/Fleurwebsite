import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onSearch?: (query: string) => void;
}

const SUGGESTIONS = [
  'Pink Peonies', 'Rose Bouquet', 'Wedding Flowers', 'Luxury Arrangement',
  'Seasonal Collection', 'Orchids', 'Tulip Bundle', 'Custom Gift Box',
];

const TRENDING = [
  { label: 'La Vie En Rose', tag: 'Bestseller' },
  { label: 'Dusk Peony Bouquet', tag: 'New' },
  { label: 'Rose Gold Muse', tag: 'New' },
];

export const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose, onSearch }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 200);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const filtered = query.length > 0
    ? SUGGESTIONS.filter(s => s.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Semi-transparent dark backdrop — page stays visible below */}
          <motion.div
            key="search-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(17, 17, 17, 0.35)',
              zIndex: 500,
            }}
          />

          {/* Search Dropdown Panel — slides from header */}
          <motion.div
            key="search-panel"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed',
              top: 'var(--header-height)',   // sits right below the navbar
              left: 0,
              right: 0,
              backgroundColor: '#FFFFFF',
              borderBottom: '1px solid var(--color-border)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.12)',
              zIndex: 501,
              padding: '2.5rem 0',
            }}
          >
            {/* Inner container — centered, wide */}
            <div
              style={{
                maxWidth: '760px',
                margin: '0 auto',
                padding: '0 2rem',
              }}
            >
            {/* Search Input Row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                borderBottom: '2px solid #111111',
                paddingBottom: '1rem',
                marginBottom: '2rem',
              }}
            >
              <Search size={22} strokeWidth={1.5} color="#888" />
              <input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && query.trim().length > 0) {
                    if (onSearch) onSearch(query);
                    onClose();
                  }
                }}
                placeholder="Search flowers, arrangements, occasions..."
                className="search-input"
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.5rem',
                  fontWeight: 300,
                  color: 'var(--color-text-primary)',
                  letterSpacing: '0.01em',
                }}
              />
              <motion.button
                onClick={onClose}
                whileHover={{ rotate: 90, scale: 1.1 }}
                transition={{ duration: 0.2 }}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '4px',
                  color: 'var(--color-text-primary)',
                  display: 'flex',
                }}
              >
                <X size={22} strokeWidth={1.5} />
              </motion.button>
            </div>

            {/* Dynamic Results */}
            {query.length > 0 ? (
              <div>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.2em',
                    color: 'var(--color-text-muted)',
                    marginBottom: '1rem',
                  }}
                >
                  Results for "{query}"
                </p>
                {filtered.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    {filtered.map((s, i) => (
                      <motion.div
                        key={s}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                        onClick={() => {
                          if (onSearch) onSearch(s);
                          onClose();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.75rem 1rem',
                          backgroundColor: 'var(--color-accent-pink-light)',
                          borderLeft: '2px solid transparent',
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                        }}
                        whileHover={{
                          backgroundColor: 'var(--color-accent-pink)',
                          borderLeftColor: '#C98E8E',
                          x: 4,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.1rem',
                            color: 'var(--color-text-primary)',
                          }}
                        >
                          {s}
                        </span>
                        <ArrowRight size={15} strokeWidth={1.5} color="#888" />
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <p
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.9rem',
                      color: 'var(--color-text-muted)',
                      fontStyle: 'italic',
                    }}
                  >
                    No results found. Try a different term.
                  </p>
                )}
              </div>
            ) : (
              /* Default: Trending Searches */
              <div>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.2em',
                    color: 'var(--color-text-muted)',
                    marginBottom: '1.25rem',
                  }}
                >
                  Trending Searches
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginBottom: '2rem' }}>
                  {TRENDING.map(({ label, tag }, i) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.06 }}
                      onClick={() => {
                        if (onSearch) onSearch(label);
                        onClose();
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.85rem 1rem',
                        backgroundColor: 'var(--color-accent-pink-light)',
                        borderLeft: '2px solid transparent',
                        cursor: 'pointer',
                      }}
                      whileHover={{
                        backgroundColor: 'var(--color-accent-pink)',
                        borderLeftColor: '#C98E8E',
                        x: 4,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.1rem',
                          color: 'var(--color-text-primary)',
                        }}
                      >
                        {label}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.65rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.15em',
                          padding: '3px 8px',
                          backgroundColor: tag === 'New' ? '#E5C3BA' : '#111111',
                          color: tag === 'New' ? '#111111' : '#FFFFFF',
                          fontWeight: 500,
                        }}
                      >
                        {tag}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Quick Category Pills */}
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.2em',
                    color: 'var(--color-text-muted)',
                    marginBottom: '1rem',
                  }}
                >
                  Browse Categories
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {['Bouquets', 'Peonies', 'Roses', 'Orchids', 'Wedding', 'Gifting', 'Seasonal'].map((cat, i) => (
                    <motion.button
                      key={cat}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 + i * 0.04 }}
                      onClick={() => {
                        if (onSearch) onSearch(cat);
                        onClose();
                      }}
                      whileHover={{ backgroundColor: '#111111', color: '#FFFFFF' }}
                      style={{
                        padding: '8px 16px',
                        border: '1px solid var(--color-border)',
                        background: '#FFFFFF',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.78rem',
                        letterSpacing: '0.08em',
                        color: 'var(--color-text-secondary)',
                        cursor: 'pointer',
                        transition: 'all 0.25s',
                      }}
                    >
                      {cat}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}
            </div>  {/* end inner container */}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
