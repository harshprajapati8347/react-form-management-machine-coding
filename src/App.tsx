import { NavLink, Outlet } from "react-router";
import type { CSSProperties } from "react";
import "./App.css";

// Extracted style logic for clean JSX and strict type checking
const getNavLinkStyle = ({ isActive }: { isActive: boolean }): CSSProperties => ({
  color: isActive ? '#ffffff' : '#a1a1aa',
  fontWeight: isActive ? 600 : 400,
  textDecoration: 'none',
  padding: '0.5rem 1rem',
  borderBottom: isActive ? '2px solid #ffffff' : '2px solid transparent',
  transition: 'all 0.2s ease-in-out',
});

export default function App() {
  return (
    <div style={layoutStyles}>
      <header style={headerStyles}>
        <h1 style={titleStyles}>React Forms Management</h1>
        
        <nav style={navStyles}>
          <NavLink to="/form1" style={getNavLinkStyle}>
            Simple Form
          </NavLink>
          <NavLink to="/form2" style={getNavLinkStyle}>
            React Hook Form
          </NavLink>
          <NavLink to="/form3" style={getNavLinkStyle}>
            RHF + Zod
          </NavLink>
        </nav>
      </header>

      <main style={mainStyles}>
        <Outlet />
      </main>
    </div>
  );
}

// ==========================================
// Strongly Typed Styles (Dark Theme Optimized)
// ==========================================

const layoutStyles: CSSProperties = {
  maxWidth: '900px',
  margin: '0 auto',
  padding: '2rem',
  minHeight: '100vh',
  backgroundColor: '#121212',
  color: '#ffffff',
  fontFamily: 'system-ui, -apple-system, sans-serif'
};

const headerStyles: CSSProperties = {
  marginBottom: '2rem',
  borderBottom: '1px solid #333',
};

const titleStyles: CSSProperties = {
  fontSize: '1.75rem',
  marginBottom: '1.5rem',
  color: '#f4f4f5'
};

const navStyles: CSSProperties = {
  display: 'flex',
  gap: '1rem',
  paddingBottom: '0.5rem'
};

const mainStyles: CSSProperties = {
  backgroundColor: '#1e1e1e',
  padding: '2rem',
  borderRadius: '8px',
  border: '1px solid #333',
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)'
};