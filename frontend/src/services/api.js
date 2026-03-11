import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Product API calls
export const productAPI = {
  getProducts: (page = 1, limit = 12, category = 'all', search = '', sort = '') => {
    return api.get('/products', {
      params: { page, limit, category, search, sort: sort || undefined },
    });
  },

  getFeaturedProducts: () => api.get('/products/featured'),

  getProduct: (id) => api.get(`/products/${id}`),

  getCategories: () => api.get('/products/categories'),
};

// Order API calls
export const orderAPI = {
  createOrder: (orderData) => api.post('/orders', orderData),

  getOrder: (id) => api.get(`/orders/${id}`),

  getOrderByNumber: (orderNumber) => api.get(`/orders/order-number/${orderNumber}`),
};

export default api;
