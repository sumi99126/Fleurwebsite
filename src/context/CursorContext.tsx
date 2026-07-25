import React, { createContext, useContext, useState, useCallback } from 'react';

export type CursorType = 'default' | 'hover' | 'text' | 'hidden';

interface CursorContextType {
  cursorType: CursorType;
  setCursorType: (type: CursorType) => void;
  hoverProps: {
    onMouseEnter: () => void;
    onMouseLeave: () => void;
  };
}

const CursorContext = createContext<CursorContextType | undefined>(undefined);

export const CursorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cursorType, setCursorTypeState] = useState<CursorType>('default');

  const setCursorType = useCallback((type: CursorType) => {
    setCursorTypeState(type);
  }, []);

  const hoverProps = {
    onMouseEnter: useCallback(() => setCursorTypeState('hover'), []),
    onMouseLeave: useCallback(() => setCursorTypeState('default'), []),
  };

  return (
    <CursorContext.Provider value={{ cursorType, setCursorType, hoverProps }}>
      {children}
    </CursorContext.Provider>
  );
};

export const useCursor = () => {
  const context = useContext(CursorContext);
  if (!context) {
    throw new Error('useCursor must be used within a CursorProvider');
  }
  return context;
};
