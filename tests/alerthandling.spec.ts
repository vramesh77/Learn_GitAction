import {test,expect,chromium} from '@playwright/test'

test('prompt alert',async()=>{

const browser = await chromium.launch({channel:'chrome'})
const context = await browser.newContext()
const page = await context.newPage()

page.on('dialog', async (dialog)=>{
    const dialogtype = dialog.type()
    const mesg = dialog.message()
console.log(mesg);

    if(dialogtype==='prompt'){
        await dialog.accept('Veera')
    }
    else if(dialogtype==='confirm'){
        await dialog.accept()
    }else{
        await dialog.dismiss()
    }
})

await page.goto('https://leafground.com/alert.xhtml;jsessionid=node0163joy0zwry4w4ndua9bx4o721374093.node0')
await page.locator('(//div//button)[6]').click()


})