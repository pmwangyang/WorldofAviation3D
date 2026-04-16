import React from 'react';

interface ResponsiveLayoutProps {
  children: {
    toolbar?: React.ReactNode;
    main?: React.ReactNode;
    sidebar?: React.ReactNode;
  };
}

export const ResponsiveLayout: React.FC<ResponsiveLayoutProps> = ({ children }) => {
  return (
    <div className="app">
      {children.toolbar}
      <div className="main-content">
        {children.main}
        {children.sidebar}
      </div>
    </div>
  );
};

export const GlobeContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="globe-container">{children}</div>;
};

export const SidebarContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="sidebar">{children}</div>;
};
