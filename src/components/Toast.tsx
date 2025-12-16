import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';

interface ToastContextType {
  showToast: (message: string) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

// eslint-disable-next-line
export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

// Fade In/Out Animation
const fadeIn = keyframes`
  from { opacity: 0; transform: translate(-50%, 20px); }
  to { opacity: 1; transform: translate(-50%, 0); }
`;

const fadeOut = keyframes`
  from { opacity: 1; transform: translate(-50%, 0); }
  to { opacity: 0; transform: translate(-50%, 20px); }
`;

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toast, setToast] = useState<{ message: string; visible: boolean } | null>(null);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const showToast = (message: string) => {
    if (toast) return; // Prevent overlapping
    setToast({ message, visible: true });
    setIsFadingOut(false);
  };

  useEffect(() => {
    if (toast && toast.visible) {
      // 2초 후 페이드아웃 시작
      const timer = setTimeout(() => {
        setIsFadingOut(true);
      }, 2000);

      // 페이드아웃 애니메이션(0.3s) 후 정리
      const cleanup = setTimeout(() => {
        setToast(null);
        setIsFadingOut(false);
      }, 2300);

      return () => {
        clearTimeout(timer);
        clearTimeout(cleanup);
      };
    }
  }, [toast]);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <ToastContainer isFadingOut={isFadingOut}>
          {toast.message}
        </ToastContainer>
      )}
    </ToastContext.Provider>
  );
};

const ToastContainer = styled.div<{ isFadingOut: boolean }>`
  position: fixed;
  bottom: 80px; 
  left: 50%;
  transform: translateX(-50%);
  background-color: rgba(30, 30, 30, 0.9);
  color: #fff;
  padding: 12px 24px;
  border-radius: 4px;
  font-family: 'Nanum Myeongjo', serif;
  font-size: 0.9rem;
  z-index: 10000;
  white-space: nowrap;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  
  animation: ${({ isFadingOut }) => (isFadingOut ? fadeOut : fadeIn)} 0.3s forwards ease-in-out;
`;
