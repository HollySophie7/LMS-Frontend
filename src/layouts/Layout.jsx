import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom"; // 💡 Import useLocation for active state
import { HiOutlineHome, HiOutlineClipboardList, HiOutlineCreditCard } from "react-icons/hi"; // 💡 Import Icons

// 1. SidebarLink Component (Handles Styling and Active State)
const SidebarLink = ({ to, Icon, label, currentPath }) => {
  const isActive =
    currentPath === to || (to !== "/" && currentPath.startsWith(to));

  // Inline style for Link component
  const linkStyle = {
    display: 'flex', 
    alignItems: 'center', 
    gap: '10px', 
    padding: '10px', 
    borderRadius: '5px', 
    fontWeight: '500', 
    transition: 'all 200ms', 
    textDecoration: 'none', // 💡 NO UNDERLINE
    color: isActive ? 'white' : '#333', // Default text is dark gray
    backgroundColor: isActive ? '#4f46e5' : 'transparent', // Indigo for active
    boxShadow: isActive ? '0 2px 5px rgba(0,0,0,0.1)' : 'none',
  };
  
  // Note: Hover effects are harder to achieve with pure inline styles, but this is clean.

  return (
    <Link to={to} style={linkStyle}>
      {Icon && <Icon style={{ height: '20px', width: '20px' }} />}
      <span>{label}</span>
    </Link>
  );
};


function Layout() {
  const location = useLocation(); // 💡 Get current path for active links

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f0f0f0' }}>
      
      {/* 2. Sidebar - Changed to White Background & Dark Text */}
      <aside 
          style={{ 
              width: '250px', 
              backgroundColor: '#fff', // 💡 WHITE BACKGROUND
              color: '#333', // 💡 DARK TEXT
              boxShadow: '2px 0 5px rgba(0,0,0,0.1)', 
              display: 'flex', flexDirection: 'column', padding: '20px', 
              position: 'sticky', top: 0, height: '100vh'
          }}
      >
        <div style={{ fontSize: '1.5em', fontWeight: 'bold', color: '#4f46e5', marginBottom: '25px' }}>
          💼 LMS
        </div>

        {/* 3. Navigation Links */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <SidebarLink
            to="/"
            Icon={HiOutlineHome}
            label="Customer Dashboard"
            currentPath={location.pathname}
          />
          <SidebarLink
            to="/loan-officer"
            Icon={HiOutlineClipboardList}
            label="Loan Applications" 
            currentPath={location.pathname}
          />
          <SidebarLink
            // 💡 Fix path based on your App.jsx structure: should be /loan-officer/delinquency
            to="/delinquency" 
            Icon={HiOutlineCreditCard}
            label="Delinquency Management"
            currentPath={location.pathname}
          />
        </nav>
      </aside>

      {/* Main Content Area */}
      <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
        <header style={{ paddingBottom: '10px', borderBottom: '1px solid #ccc', marginBottom: '20px' }}>
          <h1>Loan Management System</h1>
        </header>
        
        <Outlet /> 
      </div>
    </div>
  );
}

export default Layout;