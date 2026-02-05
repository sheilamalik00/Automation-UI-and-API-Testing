const { expect } = require('chai');
const apiHelper = require('./apiHelper');

describe('Reqres API Automation Test', () => {

    // Test Case 1: GET Users
    it('should successfully get users list on page 2', async () => {
        const response = await apiHelper.getUsers(2);
        
        expect(response.status).to.equal(200);
        expect(response.body.data).to.be.an('array');
        expect(response.body.data.length).to.be.at.least(1);
        
        // Pastikan minimal satu user memiliki ID dan Email
        const firstUser = response.body.data[0];
        expect(firstUser).to.have.property('id');
        expect(firstUser).to.have.property('email');
    });

    // Test Case 2: Create User (Data-Driven Approach)
    const userScenarios = [
        { name: "Sheila", job: "QA" }
    ];

    userScenarios.forEach((user) => {
        it(`should successfully create user for: ${user.name}`, async () => {
            const response = await apiHelper.createUser(user);
            
            expect(response.status).to.equal(201);
            expect(response.body).to.have.property('id');
            expect(response.body).to.have.property('createdAt');
            expect(response.body.name).to.equal(user.name);
        });
    });

    // Test Case 3: Login Negatif
    it('should return error 400 when logging in without password', async () => {
        const invalidLogin = { "email": "rachel.howell@reqres.in" }; 
        const response = await apiHelper.login(invalidLogin);
        
        expect(response.status).to.equal(400);
        expect(response.body).to.have.property('error');~
        expect(response.body.error).to.equal('Missing password');
    });

});