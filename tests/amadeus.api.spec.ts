
import {test, expect } from '@playwright/test'

let oauth_config = {

    tokenURL : "https://test.api.amadeus.com/v1/security/oauth2/token",
    clientId : process.env.OAUTH_CLIENT_ID!,
    clientSecret : process.env.OAUTH_CLIENT_SECRET!,
    grantType : process.env.GRANT_TYPE!
}


test('POST__generate the access token', async({request})=>{

    let response =await request.post(oauth_config.tokenURL, {
         form : {
            grant_type : oauth_config.grantType,
            client_id : oauth_config.clientId,
            client_secret : oauth_config.clientSecret
         }
    })

    expect(response.status).toBe(200);
    let jsonResponse= response.json();
    console.log(jsonResponse);

    // let accessToken = jsonResponse.access_token;
    // console.log(accessToken);
});