import { useState } from 'react';

const TEST_USER = import.meta.env.VITE_TEST_USER;
const TEST_PASS = import.meta.env.VITE_TEST_PASS;

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePassword = (password) => {
    // Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);
  };

  const login = async (email, password) => {
    setLoading(true);
    setError(null);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      setLoading(false);
      return false;
    }

    if (!validatePassword(password)) {
      setError('Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.');
      setLoading(false);
      return false;
    }

    if (email === TEST_USER && password === TEST_PASS) {
      setLoading(false);
      return true;
    } else {
      setError('Invalid email or password.');
      setLoading(false);
      return false;
    }
  };

  return { login, loading, error, validateEmail, validatePassword };
};
