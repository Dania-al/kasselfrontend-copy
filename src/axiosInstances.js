import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

// api.interceptors.response.use(
//   res => res,
//   async err => {
//     const originalRequest = err.config;
//     if ((err.response.status === 401 || err.response.status === 403) && !originalRequest._retry) {
//       originalRequest._retry = true;
//       await api.post('/users/refresh-token');
//       return api(originalRequest);
//     }
//     return Promise.reject(err);
//   }
// );

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error) => {
  failedQueue.forEach(p => error ? p.reject(error) : p.resolve());
  failedQueue = [];
};

api.interceptors.response.use(
  res => res,
  async err => {
    const originalRequest = err.config;

    // Only handle auth errors for requests that are not /users/profile
    if ((err.response.status === 401 || err.response.status === 403) && !originalRequest._retry) {
      originalRequest._retry = true;

      if (!isRefreshing) {
        isRefreshing = true;
        try {
          await api.post('/users/refresh-token', {});
          processQueue(null);
          return api(originalRequest);
        } catch (refreshErr) {
          processQueue(refreshErr);
          return Promise.reject(refreshErr);
        } finally {
          isRefreshing = false;
        }
      } else {
        // Queue other requests
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(() => api(originalRequest));
      }
    }

    return Promise.reject(err);
  }
);

export default api;
