import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:9112/api",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    }
});

// INTERCEPTOR DE SEGURIDAD
// Antes de que salga cualquier peticion, le pegamos el token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token){
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;