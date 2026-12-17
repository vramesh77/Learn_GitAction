import {test,expect,chromium} from '@playwright/test'
import path from 'node:path'

test('storage state', async({page})=>{

    await page.goto('https://www.saucedemo.com/')
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user')
    await page.getByPlaceholder('Password').fill("secret_sauce")
    await page.locator('[data-test="login-button"]').click()

    await page.context().storageState({path :'data/auth.json'})

})

test('reuse storagestate', async()=>{
const browser = await chromium.launch({channel:'chrome'})
const context = await browser.newContext({storageState:'data/auth.json'})
const page = await context.newPage()
await page.goto('https://www.saucedemo.com/')

})

test("checking browser", async()=>{
const browser=await chromium.launch()
const context=await browser.newContext()
const page = await context.newPage()
const [response]= await Promise.all([
    page.waitForResponse(res=>res.url().includes('/orders')),
    page.locator('#id').click()
])

const responsebody=await response.json()
})