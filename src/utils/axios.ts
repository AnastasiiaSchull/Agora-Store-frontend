import axios from 'axios';

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
console.log('baseUrl', baseUrl);
const api = axios.create({
    baseURL: baseUrl,
    headers: {
        withCredentials: true
    },
});


api.interceptors.response.use(
    response => response,
    error => {
        console.error('API Error:', error);
        return Promise.reject(error);
    }
);

export default api;