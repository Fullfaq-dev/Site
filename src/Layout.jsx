import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function Layout({ children }) {
  const location = useLocation();

  useEffect(() => {
    document.title = "Fullfaq-dev";
  }, [location]);

  return (
    <div className="min-h-screen">
      {children}
    </div>
  );
}