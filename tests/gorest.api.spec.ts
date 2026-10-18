
import { test, expect} from '@playwright/test'
import { emit } from 'node:cluster';
import { json } from 'node:stream/consumers';

let AUTH_TOKEN = {Authorization : 'Bearer 2aa25560fdbfd3f7c1ffca5173463668d04580568905392b3dd3e80b5a241e7d'};

test(' get api test the go rest', async({request})=>{

    let response  = await request.get('https://gorest.co.in/public/v2/users/8565265', {
        headers : AUTH_TOKEN
    });
    
   // console.log(response);
    let jsonBody = await response.json()
    console.log(jsonBody);
    console.log(response.status());
    console.log(response.statusText());

});

// create new user
test('post test the go rest api', async({request})=>{

    let userData = {

        name : 'sunil',
        gender : 'male',
        email : `sunil_${Date.now()}@gmail.com`,
        status : 'Active'
    }

    // JSON Object to Json -> its serialization
    let response  = await request.post('https://gorest.co.in/public/v2/users', {
        headers : AUTH_TOKEN,
        data : userData
    });
    
   // console.log(response);
    let jsonBody = await response.json()
    console.log(jsonBody);
    console.log(response.status());
    console.log(response.statusText());

});

// Update the user
test('put test the go rest api', async({request})=>{

    let userData = {

        name : 'sunil',
        gender : 'male',
        email : 'sunil123456@gmail.com',
        status : 'Active'
    }

    // JSON Object to Json -> its serialization
    let response  = await request.put('https://gorest.co.in/public/v2/users/8565265', {
        headers : AUTH_TOKEN,
        data : userData
    });
    
   // console.log(response);
   let jsonBody = await response.json()
   console.log(jsonBody);
    console.log(response.status());
    console.log(response.statusText());

});

test('patch test the go rest api', async({request})=>{

    let userData = {

        name : 'Anil',
        gender : 'male',
        email : 'sunil123456@gmail.com',
        status : 'Active'
    }

    // JSON Object to Json -> its serialization
    let response  = await request.patch('https://gorest.co.in/public/v2/users/8565265', {
        headers : AUTH_TOKEN,
        data : userData
    });
    
   // console.log(response);
   let jsonBody = await response.json()
   console.log(jsonBody);
    console.log(response.status());
    console.log(response.statusText());

});

test('delete test the go rest api', async({request})=>{

    let userData = {

        name : 'Anil',
        gender : 'male',
        email : 'sunil123456@gmail.com',
        status : 'Active'
    }

    // JSON Object to Json -> its serialization
    let response  = await request.delete('https://gorest.co.in/public/v2/users/8565265', {
        headers : AUTH_TOKEN,
        data : userData
    });
    
   // console.log(response);
//    let jsonBody = await response.json()
//    console.log(jsonBody);
    console.log(response.status());
    console.log(response.statusText());

});


