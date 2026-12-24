import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { userAPI } from '../utils/api';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      console.error('Failed to parse user from localStorage:', e);
      return null;
    }
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const token = localStorage.getItem('authToken');
    const savedUser = localStorage.getItem('user');
    return Boolean(token && savedUser);
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const pendingAuthActionRef = useRef(null);

  const openAuthModal = (onSuccessAction = null) => {
    pendingAuthActionRef.current = typeof onSuccessAction === 'function' ? onSuccessAction : null;
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setAuthModalOpen(false);
    pendingAuthActionRef.current = null;
  };

  const handleAuthModalSuccess = (userData) => {
    const action = pendingAuthActionRef.current;
    pendingAuthActionRef.current = null;
    setAuthModalOpen(false);
    if (typeof action === 'function') {
      action(userData);
    }
  };

  const requireLogin = (action) => {
    if (isAuthenticated) {
      if (typeof action === 'function') action();
      return true;
    }
    openAuthModal(action);
    return false;
  };

  // Load user and sync database on mount
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (user && token) {
      if (user.isOffline) {
        setIsOfflineMode(true);
      }
    }
  }, []);


  // Check if error is network/connection error (server down)
  const isServerDown = (err) => {
    return !err.response || 
           err.code === 'ERR_NETWORK' || 
           err.message?.toLowerCase().includes('network error') ||
           err.response?.status >= 500;
  };

  // Fetch user profile from API
  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem('authToken');
      if (!token) throw new Error('No authentication token found');

      if (isOfflineMode) {
        const savedUser = localStorage.getItem('user');
        if (savedUser) return { success: true, data: JSON.parse(savedUser), isOffline: true };
      }

      const response = await userAPI.getProfile();

      setUser(response.data);
      localStorage.setItem('user', JSON.stringify(response.data));
      setIsAuthenticated(true);
      setIsOfflineMode(false);

      return { success: true, data: response.data };
    } catch (err) {
      if (isServerDown(err)) {
        setIsOfflineMode(true);
        const savedUser = localStorage.getItem('user');
        if (savedUser) return { success: true, data: JSON.parse(savedUser), isOffline: true };
      }
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Update user profile
  const updateUserProfile = async (profileData) => {
    try {
      setLoading(true);
      setError(null);

      if (isOfflineMode) {
        const updatedUser = { ...user, ...profileData, isOffline: true };
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        return { success: true, data: updatedUser, isOffline: true };
      }

      const response = await userAPI.updateProfile(profileData);

      setUser(response.data);
      localStorage.setItem('user', JSON.stringify(response.data));
      return { success: true, data: response.data };
    } catch (err) {
      if (isServerDown(err)) {
        setIsOfflineMode(true);
        const updatedUser = { ...user, ...profileData, isOffline: true };
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        return { success: true, data: updatedUser, isOffline: true };
      }
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Login user
  const login = async (credentials) => {
    try {
      setLoading(true);
      setError(null);

      const response = await userAPI.login(credentials);
      const { user: userData, token } = response.data;

      setUser(userData);
      setIsAuthenticated(true);
      setIsOfflineMode(false);
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('authToken', token);

      return { success: true, data: userData };
    } catch (err) {
      setError(err.response?.data?.error || err.message);
      return { success: false, error: err.response?.data?.error || err.message };
    } finally {
      setLoading(false);
    }
  };

  // Register user
  const register = async (userData) => {
    try {
      setLoading(true);
      setError(null);

      const response = await userAPI.register(userData);
      const { user: newUser, token } = response.data;

      setUser(newUser);
      setIsAuthenticated(true);
      setIsOfflineMode(false);
      localStorage.setItem('user', JSON.stringify(newUser));
      localStorage.setItem('authToken', token);

      return { success: true, data: newUser };
    } catch (err) {
      setError(err.response?.data?.error || err.message);
      return { success: false, error: err.response?.data?.error || err.message };
    } finally {
      setLoading(false);
    }
  };

  // Request OTP
  const sendOTP = async (email) => {
    try {
      setLoading(true);
      setError(null);

      const response = await userAPI.sendOTP(email);
      return { 
        success: true, 
        message: response.data.message, 
        email: response.data.email,
        cooldown: response.data.cooldown || 30,
        expiresIn: response.data.expires_in || 300,
      };


    } catch (err) {
      const errMsg = err.response?.data?.error || err.message;
      setError(errMsg);
      return {
        success: false,
        error: errMsg,
        retryAfter: err.response?.data?.retry_after,
        code: err.response?.data?.code,
        status: err.response?.status,
      };
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const verifyOTP = async (email, otp) => {
    try {
      setLoading(true);
      setError(null);

      const response = await userAPI.verifyOTP(email, otp);
      const { user: userData, token, message } = response.data;

      setUser(userData);
      setIsAuthenticated(true);
      setIsOfflineMode(false);
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('authToken', token);

      return { success: true, data: userData, message };
    } catch (err) {
      const errMsg = err.response?.data?.error || err.message;
      setError(errMsg);
      return {
        success: false,
        error: errMsg,
        code: err.response?.data?.code,
        attemptsRemaining: err.response?.data?.attempts_remaining,
      };
    } finally {
      setLoading(false);
    }
  };

  // Logout user
  const logout = async () => {
    try {
      await userAPI.logout();
    } catch (e) {
      console.error('Logout error:', e);
    }
    setUser(null);
    setIsAuthenticated(false);
    setIsOfflineMode(false);
    localStorage.removeItem('user');
    localStorage.removeItem('authToken');
    localStorage.removeItem('userToken');
    localStorage.removeItem('userProfile');
    localStorage.removeItem('cart');
    localStorage.removeItem('eacyclic_last_shipping');
  };

  // Logout from all devices
  const logoutAll = async () => {
    try {
      await userAPI.logoutAll();
    } catch (e) {
      console.error('Logout all error:', e);
    }
    setUser(null);
    setIsAuthenticated(false);
    setIsOfflineMode(false);
    localStorage.removeItem('user');
    localStorage.removeItem('authToken');
    localStorage.removeItem('userToken');
    localStorage.removeItem('userProfile');
    localStorage.removeItem('cart');
    localStorage.removeItem('eacyclic_last_shipping');
  };


  // Save or update an address in the user's saved_addresses profile on the server
  const saveUserAddress = async (addressData) => {
    try {
      const currentAddresses = Array.isArray(user?.saved_addresses) ? [...user.saved_addresses] : [];
      let updatedAddresses = [];

      if (addressData.id) {
        // Update existing address
        updatedAddresses = currentAddresses.map(addr => {
          if (addr.id === addressData.id) {
            return { ...addr, ...addressData };
          }
          return addressData.isDefault ? { ...addr, isDefault: false } : addr;
        });
      } else {
        // Add new address
        const newAddress = {
          ...addressData,
          id: Date.now(),
          isDefault: currentAddresses.length === 0 || addressData.isDefault
        };
        // If new address is default, reset other defaults
        if (newAddress.isDefault) {
          updatedAddresses = currentAddresses.map(a => ({ ...a, isDefault: false }));
        } else {
          updatedAddresses = [...currentAddresses];
        }
        updatedAddresses.unshift(newAddress);
      }

      // Sync phone and primary address string to profile
      const defaultAddr = updatedAddresses.find(a => a.isDefault) || updatedAddresses[0];
      const primaryAddressString = defaultAddr
        ? `${defaultAddr.houseName || ''}, ${defaultAddr.area ? defaultAddr.area + ', ' : ''}${defaultAddr.city || ''}, ${defaultAddr.district || ''}, ${defaultAddr.state || ''} - ${defaultAddr.pincode || ''}`
        : '';

      const payload = {
        saved_addresses: updatedAddresses,
        phone: defaultAddr?.phone || user?.phone || '',
        address: primaryAddressString || user?.address || ''
      };

      return await updateUserProfile(payload);
    } catch (e) {
      console.error('Error saving user address:', e);
      return { success: false, error: e.message };
    }
  };

  // Delete an address from profile
  const deleteUserAddress = async (addressId) => {
    try {
      const currentAddresses = Array.isArray(user?.saved_addresses) ? [...user.saved_addresses] : [];
      const updatedAddresses = currentAddresses.filter(a => a.id !== addressId);
      if (updatedAddresses.length > 0 && !updatedAddresses.some(a => a.isDefault)) {
        updatedAddresses[0].isDefault = true;
      }
      return await updateUserProfile({ saved_addresses: updatedAddresses });
    } catch (e) {
      console.error('Error deleting address:', e);
      return { success: false, error: e.message };
    }
  };

  const value = {
    user,
    loading,
    error,
    isAuthenticated,
    isOfflineMode,
    authModalOpen,
    openAuthModal,
    closeAuthModal,
    handleAuthModalSuccess,
    requireLogin,
    fetchUserProfile,
    updateUserProfile,
    saveUserAddress,
    deleteUserAddress,
    login,
    register,
    sendOTP,
    verifyOTP,
    logout,
    logoutAll,
  };


  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export default UserContext;
