import { Page,expect,Locator } from "@playwright/test";

export class learning{
//test data  if any
//locators
//constructor
//methods 
readonly userloginusername:Locator
readonly userpassword:Locator
readonly page:Page

constructor(page:Page){
this.page=page,
this.userloginusername=page.locator('')
this.userpassword=page.locator('')
}

async name(params:string) {
    
}

}