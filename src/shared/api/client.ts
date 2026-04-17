import axios from 'axios';

export const apiClient = axios.create({
    baseURL: 'https://api.securepath.com', // Change to your IP/Domain
    timeout: 10000,
});