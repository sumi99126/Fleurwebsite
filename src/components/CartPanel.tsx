import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2 } from 'lucide-react';

interface CartItem {
  id: number;
  combinationKey?: string;
  name: string;
  price: number;
  qty: number;
  color: string;
  image?: string;
  selectedGifts?: { id: number; name: string; price: number; icon: string }[];
  originalPrice?: number;
}

interface CartPanelProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onQtyChange: (itemKey: any, delta: number) => void;
  onRemove: (itemKey: any) => void;
}

export const CartPanel: React.FC<CartPanelProps> = ({
  isOpen,
  onClose,
  items,
  onQtyChange,
  onRemove,
}) => {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(17, 17, 17, 0.25)',
              backdropFilter: 'blur(2px)',
              zIndex: 998,
            }}
          />

          {/* Slide-in Panel */}
          <motion.aside
            key="cart-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 260, mass: 0.8 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              width: '420px',
              maxWidth: '95vw',
              height: '100vh',
              backgroundColor: '#FFFFFF',
              zIndex: 999,
              display: 'flex',
              flexDirection: 'column',
              borderLeft: '1px solid var(--color-border)',
              boxShadow: '-8px 0 40px rgba(0,0,0,0.08)',
            }}
          >
            {/* Panel Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1.5rem 2rem',
                borderBottom: '1px solid var(--color-border)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <ShoppingBag size={18} strokeWidth={1.5} />
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.8rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.15em',
                    fontWeight: 500,
                  }}
                >
                  Your Cart ({items.reduce((s, i) => s + i.qty, 0)})
                </span>
              </div>

              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.2 }}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '6px',
                  color: 'var(--color-text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={20} strokeWidth={1.5} />
              </motion.button>
            </div>

            {/* Items List */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem 2rem' }}>
              {items.length === 0 ? (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '60%',
                    gap: '1rem',
                    color: 'var(--color-text-muted)',
                    textAlign: 'center',
                  }}
                >
                  <ShoppingBag size={40} strokeWidth={1} />
                  <p
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.9rem',
                      letterSpacing: '0.05em',
                    }}
                  >
                    Your cart is empty
                  </p>
                  <span
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontStyle: 'italic',
                      fontSize: '1rem',
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    Add some blooms to get started
                  </span>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {items.map((item) => (
                    <motion.div
                      key={item.combinationKey || item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        paddingBottom: '1.5rem',
                        borderBottom: '1px solid var(--color-border)',
                      }}
                    >
                      {/* Product Image or Swatch */}
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{
                            width: '64px',
                            height: '80px',
                            objectFit: 'cover',
                            flexShrink: 0,
                            border: '1px solid var(--color-border)',
                            borderRadius: '4px',
                          }}
                        />
                      ) : (
                        <div
                          style={{
                            width: '64px',
                            height: '80px',
                            backgroundColor: item.color,
                            flexShrink: 0,
                            border: '1px solid var(--color-border)',
                            borderRadius: '4px',
                          }}
                        />
                      )}

                      <div style={{ flex: 1 }}>
                        <p
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.1rem',
                            marginBottom: '4px',
                          }}
                        >
                          {item.name}
                        </p>
                        <p
                          style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.8rem',
                            color: 'var(--color-text-muted)',
                            marginBottom: '0.5rem',
                            letterSpacing: '0.05em',
                          }}
                        >
                          ${item.price.toFixed(2)}
                        </p>

                        {/* Gift Options List */}
                        {item.selectedGifts && item.selectedGifts.length > 0 && (
                          <div style={{ marginTop: '4px', marginBottom: '8px', display: 'flex', flexDirection: 'column', gap: '3px', padding: '6px 8px', backgroundColor: 'var(--color-bg-primary)', borderRadius: '4px', border: '1px dashed var(--color-border)' }}>
                            <span style={{ fontSize: '0.62rem', fontFamily: 'var(--font-sans)', fontWeight: 600, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                              Gift Extras:
                            </span>
                            {item.selectedGifts.map(gift => (
                              <span key={gift.id} style={{ fontSize: '0.68rem', fontFamily: 'var(--font-sans)', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <span>{gift.icon}</span>
                                <span>{gift.name}</span>
                                <span style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>(${gift.price})</span>
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Qty Controls */}
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                          }}
                        >
                          <motion.button
                            whileTap={{ scale: 0.85 }}
                            onClick={() => onQtyChange(item.combinationKey || item.id, -1)}
                            style={{
                              width: '28px',
                              height: '28px',
                              border: '1px solid var(--color-border)',
                              background: 'none',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: 'var(--color-text-primary)',
                            }}
                          >
                            <Minus size={12} strokeWidth={2} />
                          </motion.button>

                          <span
                            style={{
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.9rem',
                              minWidth: '20px',
                              textAlign: 'center',
                            }}
                          >
                            {item.qty}
                          </span>

                          <motion.button
                            whileTap={{ scale: 0.85 }}
                            onClick={() => onQtyChange(item.combinationKey || item.id, 1)}
                            style={{
                              width: '28px',
                              height: '28px',
                              border: '1px solid var(--color-border)',
                              background: 'none',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: 'var(--color-text-primary)',
                            }}
                          >
                            <Plus size={12} strokeWidth={2} />
                          </motion.button>
                        </div>
                      </div>

                      {/* Total + Remove */}
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'flex-end',
                          gap: '0.5rem',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.9rem',
                            fontWeight: 500,
                          }}
                        >
                          ${(item.price * item.qty).toFixed(2)}
                        </span>
                        <motion.button
                          whileHover={{ color: '#C98E8E' }}
                          whileTap={{ scale: 0.85 }}
                          onClick={() => onRemove(item.combinationKey || item.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--color-text-muted)',
                            display: 'flex',
                            alignItems: 'center',
                          }}
                        >
                          <Trash2 size={14} strokeWidth={1.5} />
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer — Total + Checkout */}
            {items.length > 0 && (
              <div
                style={{
                  padding: '1.5rem 2rem',
                  borderTop: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-accent-pink-light)',
                }}
              >
                {/* Subtotal */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    marginBottom: '1.25rem',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.75rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.15em',
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    Subtotal
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.4rem',
                    }}
                  >
                    ${total.toFixed(2)}
                  </span>
                </div>

                {/* Checkout Button */}
                <motion.button
                  whileHover={{ backgroundColor: '#333333' }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    backgroundColor: '#111111',
                    color: '#FFFFFF',
                    border: 'none',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.8rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.2em',
                    fontWeight: 500,
                    marginBottom: '0.75rem',
                  }}
                >
                  Proceed to Checkout
                </motion.button>

                <p
                  style={{
                    textAlign: 'center',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.72rem',
                    color: 'var(--color-text-muted)',
                    letterSpacing: '0.05em',
                  }}
                >
                  Free delivery on orders over $150
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
