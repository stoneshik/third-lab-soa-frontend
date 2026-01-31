import axios from "axios";

export const api = axios.create({
    baseURL: "https://localhost:33510/api/v1",
    withCredentials: true,
    headers: {
        'Content-Type': 'application/xml',
        'Accept': 'application/xml',
    },
});
