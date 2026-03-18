import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api', // Your Backend URL
});

API.interceptors.request.use(
    (config) => {
      // 1. Grab the token from storage
      const token = localStorage.getItem('token'); 
  
      // 2. If token exists, add it to the headers
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );
export default API;