import axios from 'axios';

const BASE_URL = 'http://localhost:5000/products';

// ----------------------------------------
// FETCH IMPLEMENTATION
// ----------------------------------------
export const fetchApi = {
    getAll: async () => {
        const response = await fetch(BASE_URL);
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
    },
    create: async (data) => {
        const response = await fetch(BASE_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
    },
    update: async (id, data) => {
        const response = await fetch(`${BASE_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
    },
    delete: async (id) => {
        const response = await fetch(`${BASE_URL}/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
    }
};

// ----------------------------------------
// AXIOS IMPLEMENTATION
// ----------------------------------------
export const axiosApi = {
    getAll: async () => {
        const response = await axios.get(BASE_URL);
        return response.data;
    },
    create: async (data) => {
        const response = await axios.post(BASE_URL, data);
        return response.data;
    },
    update: async (id, data) => {
        const response = await axios.put(`${BASE_URL}/${id}`, data);
        return response.data;
    },
    delete: async (id) => {
        const response = await axios.delete(`${BASE_URL}/${id}`);
        return response.data;
    }
};
