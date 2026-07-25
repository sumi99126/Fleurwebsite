import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Plus, Minus, ShoppingBag, Check } from 'lucide-react';
import { useCursor } from '../context/CursorContext';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  color: string;
  description: string;
}

interface QuickViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  onAddToCart: (product: Product, quantity: number) => void;
  isWishlisted: boolean;
  onToggleWishlist: (id: number) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  isOpen,
  onClose,
  product,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) => {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { hoverProps } = useCursor();

  // Reset quantity when modal changes/opens
  useEffect(() => {
    if (isOpen) {
      setQty(1);
      setAdded(false);
    }
  }, [isOpen, product]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  if (!product) return null;

  const handleAddClick = () => {
    onAddToCart(product, qty);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose(); // Automatically close modal after adding for premium smooth feel
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="quickview-overlay-wrapper"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
          }}
        >
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={onClose}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(17, 17, 17, 0.4)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '920px',
              backgroundColor: '#FFFFFF',
              borderRadius: '0px',
              border: '1px solid var(--color-border)',
              display: 'grid',
              gridTemplateColumns: 'repeat(12, 1fr)',
              overflow: 'hidden',
              boxShadow: '0 30px 90px rgba(0, 0, 0, 0.15)',
              zIndex: 1001,
            }}
            className="quickview-modal"
          >
            {/* Close Button */}
            <motion.button
              onClick={onClose}
              {...hoverProps}
              whileHover={{ rotate: 90, scale: 1.1 }}
              transition={{ duration: 0.2 }}
              style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                zIndex: 1005,
                background: '#FFFFFF',
                border: '1px solid var(--color-border)',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-text-primary)',
                cursor: 'pointer',
              }}
            >
              <X size={18} strokeWidth={1.5} />
            </motion.button>

            {/* Left: Product Image & Color Swatch Frame */}
            <div
              className="quickview-image"
              style={{
                gridColumn: 'span 6',
                backgroundColor: 'var(--color-accent-pink-light)',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '450px',
                padding: '2.5rem',
                borderRight: '1px solid var(--color-border)',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid var(--color-border)',
                  padding: '1rem',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
                }}
              >
                <motion.img
                  initial={{ scale: 1.1, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.6 }}
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    maxHeight: '380px',
                    objectFit: 'cover',
                  }}
                />
              </div>

              {/* Decorative Swatch Indicator */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '1.5rem',
                  left: '2.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: 'rgba(255, 255, 255, 0.8)',
                  padding: '6px 12px',
                  backdropFilter: 'blur(4px)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <span
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    backgroundColor: product.color,
                    display: 'block',
                    border: '1px solid rgba(0,0,0,0.1)',
                  }}
                />
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.65rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  Signature Palette
                </span>
              </div>
            </div>

            {/* Right: Details Form */}
            <div
              className="quickview-details"
              style={{
                gridColumn: 'span 6',
                padding: '3.5rem 3rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              {/* Category */}
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.2em',
                  color: '#C98E8E',
                  fontWeight: 500,
                  marginBottom: '0.75rem',
                  display: 'block',
                }}
              >
                {product.category}
              </span>

              {/* Title & Wishlist */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '1rem',
                }}
              >
                <h2
                  className="quickview-title"
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '2.2rem',
                    lineHeight: '1.1',
                    color: 'var(--color-text-primary)',
                    margin: 0,
                    fontWeight: 400,
                  }}
                >
                  {product.name}
                </h2>
                
                {/* Wishlist */}
                <motion.button
                  {...hoverProps}
                  onClick={() => onToggleWishlist(product.id)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: '8px',
                    cursor: 'pointer',
                    color: isWishlisted ? '#C98E8E' : 'var(--color-text-muted)',
                    display: 'flex',
                  }}
                >
                  <Heart
                    size={22}
                    strokeWidth={1.5}
                    fill={isWishlisted ? '#C98E8E' : 'none'}
                  />
                </motion.button>
              </div>

              {/* Price */}
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.5rem',
                  color: 'var(--color-text-primary)',
                  marginBottom: '1.75rem',
                  fontWeight: 300,
                }}
              >
                ${product.price}
              </div>

              {/* Description */}
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.9rem',
                  color: 'var(--color-text-secondary)',
                  lineHeight: '1.7',
                  marginBottom: '2.5rem',
                  fontWeight: 300,
                }}
              >
                {product.description}
              </p>

              {/* Quantity Selector & Add to Cart Container */}
              <div
                className="quickview-actions"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.5rem',
                }}
              >
                {/* Quantity input */}
                <div
                  className="quickview-qty"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    border: '1px solid var(--color-border)',
                    height: '48px',
                    padding: '0 8px',
                  }}
                >
                  <motion.button
                    {...hoverProps}
                    onClick={() => setQty(q => Math.max(1, q - 1))}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '4px 8px',
                      color: 'var(--color-text-secondary)',
                      display: 'flex',
                    }}
                  >
                    <Minus size={14} strokeWidth={1.5} />
                  </motion.button>
                  
                  <span
                    style={{
                      width: '32px',
                      textAlign: 'center',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.9rem',
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    {qty}
                  </span>

                  <motion.button
                    {...hoverProps}
                    onClick={() => setQty(q => q + 1)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '4px 8px',
                      color: 'var(--color-text-secondary)',
                      display: 'flex',
                    }}
                  >
                    <Plus size={14} strokeWidth={1.5} />
                  </motion.button>
                </div>

                {/* Add to Cart button */}
                <motion.button
                  className="quickview-add-btn"
                  {...hoverProps}
                  onClick={handleAddClick}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    flex: 1,
                    height: '48px',
                    backgroundColor: added ? '#3E5F49' : 'var(--color-text-primary)',
                    color: '#FFFFFF',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.8rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.15em',
                    cursor: 'pointer',
                    transition: 'background-color 0.3s ease',
                  }}
                >
                  {added ? (
                    <>
                      <Check size={16} strokeWidth={1.5} />
                      Added successfully
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={16} strokeWidth={1.5} />
                      Add to bouquet
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
