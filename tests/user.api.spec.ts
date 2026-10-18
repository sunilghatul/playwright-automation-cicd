
import { APIHelper } from '../src/api/ApiHelper.js';
import {expect, test } from '../src/fixtures/apiFixtures.js'
const TOKEN = process.env.AUTH_TOKEN!;
let AUTH_TOKEN = {Authorization : `Bearer ${TOKEN}`}


test ('GET API__Get All Users', async ({apiHelper})=>{

    let response = await apiHelper.get('/public/v2/users', AUTH_TOKEN)
    expect(response.status).toBe(200);
    expect(response.body.length).toBeGreaterThan(0);

})

test ('Post API _ create an user', async({apiHelper})=>{

    let userData = {
        name : 'Sunil',
        gender : 'male',
        status : 'Active',
        email : `sunil_${Date.now}@automation.com`
    }
    let response = await apiHelper.post('/public/v2/users', userData, AUTH_TOKEN)
    expect(response.status).toBe(201);
    expect(response.body.name).toBe(userData.name);
    let userId = response.body.id;
    console.log('new created user ' , userId);
});