import { APIRequestContext} from '@playwright/test'

export class APIHelper
{

private readonly request : APIRequestContext;
private readonly baseUrl : string;


constructor (request : APIRequestContext, baseUrl:string)
{
    this.request=request;
    this.baseUrl=baseUrl;
}


//Get Method
async get(endPoint:string, headers? : Record<string, string>)
{
    let response = await this.request.get(`${this.baseUrl}${endPoint}`, {
        headers:headers
        
        
     });
   
     return {
        status : response.status (),
        body : await response.json()
     }
}

async post(endPoint:string, data:object, headers? : Record<string, string>)
{
    let response = await this.request.post(`${this.baseUrl}${endPoint}`, {
        data : data,
        headers:headers
     });
     console.log('new created user is ' , response);
     return {
        status : response.status (),
        body : await response.json()
     }
}

async put(endPoint:string, data:object, headers? : Record<string, string>)
{
    let response = await this.request.put(`${this.baseUrl}${endPoint}`, {
        data : data,
        headers:headers
     });
     return {
        status : response.status (),
        body : await response.json()
     }
}

async delete(endPoint:string,  headers? : Record<string, string>)
{
    let response = await this.request.post(`${this.baseUrl}${endPoint}`, {
        headers:headers
     });
     return {
        status : response.status (),
        body : await response.json()
     }
}

}
