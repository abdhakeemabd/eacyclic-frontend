'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { adminAPI } from '../utils/api';

const AdminContext = createContext();

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

export const AdminProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [themeColor, setThemeColor] = useState('indigo');
  const [themeHydrated, setThemeHydrated] = useState(false);

  // Restore session & preferences from localStorage safely on client mount
  useEffect(() => {
    try {
      const storedAdmin = localStorage.getItem('adminUser');
      const storedToken = localStorage.getItem('adminToken');
      if (storedAdmin && storedToken) {
        const parsedAdmin = JSON.parse(storedAdmin);
        setAdminUser(parsedAdmin);
        setIsAuthenticated(true);
      }
      setDarkMode(localStorage.getItem('adminDarkMode') === 'true');
      setThemeColor(localStorage.getItem('adminThemeColor') || 'indigo');
    } catch (error) {
      console.error('Error parsing stored admin:', error);
      try {
        localStorage.removeItem('adminUser');
        localStorage.removeItem('adminToken');
      } catch {
        // ignore
      }
    } finally {
      setThemeHydrated(true);
      setLoading(false);
    }
  }, []);

  // Theme effects (only apply admin dark mode on /admin routes so public storefront stays clean)
  useEffect(() => {
    if (!themeHydrated) return;
    const isAdminRoute =
      typeof window !== 'undefined' && window.location.pathname.startsWith('/admin');
    if (darkMode && isAdminRoute) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('adminDarkMode', String(darkMode));
    } catch {
      // ignore
    }
  }, [darkMode, themeHydrated]);

  useEffect(() => {
    if (!themeHydrated) return;
    document.documentElement.setAttribute('data-theme', themeColor);
    try {
      localStorage.setItem('adminThemeColor', themeColor);
    } catch {
      // ignore
    }
  }, [themeColor, themeHydrated]);

  // Login — calls real Django backend
  const login = async (username, password) => {
    try {
      const response = await adminAPI.login(username, password);
      const { token, user } = response.data;

      setAdminUser(user);
      setIsAuthenticated(true);
      localStorage.setItem('adminUser', JSON.stringify(user));
      localStorage.setItem('adminToken', token);

      return { success: true };
    } catch (error) {
      const message =
        error.response?.data?.error || 'Login failed. Please try again.';
      return { success: false, message };
    }
  };

  const logout = async () => {
    try {
      await adminAPI.logout();
    } catch (e) {
      console.warn('Backend admin logout notice:', e);
    } finally {
      setAdminUser(null);
      setIsAuthenticated(false);
      localStorage.removeItem('adminUser');
      localStorage.removeItem('adminToken');
    }
  };

  const logoutAll = async () => {
    try {
      await adminAPI.logoutAll();
    } catch (e) {
      console.warn('Backend admin logout-all notice:', e);
    } finally {
      setAdminUser(null);
      setIsAuthenticated(false);
      localStorage.removeItem('adminUser');
      localStorage.removeItem('adminToken');
    }
  };

  const toggleDarkMode = () => setDarkMode((prev) => !prev);
  const changeTheme = (color) => setThemeColor(color);

  return (
    <AdminContext.Provider
      value={{
        isAuthenticated,
        adminUser,
        login,
        logout,
        logoutAll,
        loading,
        darkMode,
        toggleDarkMode,
        themeColor,
        changeTheme,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};
