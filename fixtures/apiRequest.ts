import{test as base, request,APIRequestContext} from '@playwright/test'

type myfixtures={apirequest:string}
export const test = base.extend<myfixtures>({
    apirequest : async({request}, use)=>{
        let token;
     // const apicontext = await request.newContext()
    const response = await request.post("https://dev277537.service-now.com/oauth_token.do",
      {
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/x-www-form-urlencoded",
        },
        form: {
          "grant_type": "password",
          "client_id": "fceccaae00114c7991b0ce5936bed6a7",
          "client_secret": "@!eh|1h)8O;p3&G*UKhlZ|P[|m2z:YNA",
          "username": "admin",
          "password": "Ck$CgQ5$mRt8",
        }
      })
    const responsebody = await response.json()
    token = responsebody.access_token
    console.log(token);
    await use(token)
    }
})