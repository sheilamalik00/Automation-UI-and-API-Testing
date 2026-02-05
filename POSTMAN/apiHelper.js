const request = require('supertest');
const BASE_URL = 'https://reqres.in/api';

// Header User-Agent untuk menghindari blokir 403 (Forbidden)
const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36';

const apiHelper = {
    getUsers: (page) => {
        return request(BASE_URL)
            .get(`/users?page=${page}`)
            .set('User-Agent', USER_AGENT);
    },
    createUser: (userData) => {
        return request(BASE_URL)
            .post('/users')
            .send(userData)
            .set('User-Agent', USER_AGENT);
    },
    login: (loginData) => {
        return request(BASE_URL)
            .post('/login')
            .send(loginData)
            .set('User-Agent', USER_AGENT);
    }
};

module.exports = apiHelper;