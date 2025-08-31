import { setAccessToken } from '@/store/slices/authslice';
import store from '@/store/store';
import axios from 'axios';
import { logout } from '@/store/slices/authslice';

export const Axios = {
    axiosInstance: axios.create({
        baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
        headers: {
            'Content-Type': 'application/json',
            // Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_KEY || ""}`,
        },
        // withCredentials: true,
    }),
};

Axios.axiosInstance.interceptors.request.use((config) => {
    let token = store.getState().auth.accessToken;
    if (!token) {
        token = localStorage.getItem('accessToken');
        if (token) store.dispatch(setAccessToken(token));
    }
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

Axios.axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            try {
                const refreshToken = localStorage.getItem('refreshToken');
                if (!refreshToken) {
                    store.dispatch(logout());
                    return Promise.reject(error);
                }
                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_API_URL}/auth/refresh-token`,
                    {},
                    {
                        headers: { Authorization: `Bearer ${refreshToken}` },
                    },
                    // { withCredentials: true },
                );
                store.dispatch(setAccessToken(response.data.accessToken));
                originalRequest.headers.Authorization = `Bearer ${response.data.accessToken}`;
                localStorage.setItem('accessToken', response.data?.accessToken);
                localStorage.setItem('refreshToken', response.data?.refreshToken);
                return Axios.axiosInstance(originalRequest);
            } catch (error) {
                store.dispatch(setAccessToken(null));
                localStorage.removeItem('accessToken');
                localStorage.removeItem('refreshToken');
                store.dispatch(logout());
                return Promise.reject(error);
            }
        }
        return Promise.reject(error);
    },
);
export default Axios;
