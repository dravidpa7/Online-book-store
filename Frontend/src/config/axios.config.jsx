import axios from "axios";
const ACCESS_TOKEN = localStorage.getItem('Token')

export const instance = axios.create(
    {
        baseURL: import.meta.env.VITE_BASE_URL,
        headers:{
            Authorization:localStorage.getItem('Token')
        }
    }
);

