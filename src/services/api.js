import axios from "axios";

// Creamos la instancia de AXIOS
const api = axios.create({
    baseURL: "http://localhost:3000",
});

export default api;