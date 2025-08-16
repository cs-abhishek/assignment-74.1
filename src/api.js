import axios from 'axios';

const BASE_URL = 'https://dummyjson.com';
const AUTH_BASE_URL = 'https://myeasykart.codeyogi.io';

// Product APIs
export const getProductList = () => {
  return axios.get(`${BASE_URL}/products`);
};

export const getProduct = (id) => {
  return axios.get(`${BASE_URL}/products/${id}`);
};

export const searchProducts = (query) => {
  return axios.get(`${BASE_URL}/products/search?q=${query}`);
};

export const getProductsByCategory = (category) => {
  return axios.get(`${BASE_URL}/products/category/${category}`);
};

// Authentication APIs
export const loginUser = (credentials) => {
  return axios.post(`${AUTH_BASE_URL}/login`, credentials);
};

export const signupUser = (userData) => {
  return axios.post(`${AUTH_BASE_URL}/signup`, userData);
};
