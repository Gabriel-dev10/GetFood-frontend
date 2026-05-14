import axios, { type AxiosInstance } from 'axios';
import { env } from '../config/env';

export const httpClient: AxiosInstance = axios.create({
  baseURL: env.REACT_APP_URL_API,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

httpClient.interceptors.response.use(
  response => response,
  error => {
    if (error?.response?.status === 401) {
      const onLogin = window.location.pathname.startsWith('/login');
      if (!onLogin) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  },
);
