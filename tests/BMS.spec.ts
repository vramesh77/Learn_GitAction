// Open the MakeMyTrip website and select the calendar date for which the flight price is the cheapest.

import{test,expect,chromium} from '@playwright/test'

// test('book ticket when its cheapest', async()=>{
//     const browser = await chromium.launch({channel:'chrome',headless:false})
//     const context = await browser.newContext({
//     ignoreHTTPSErrors: true
// });
//     const page = await context.newPage()
//     await page.goto("https://www.makemytrip.com/", {
//     waitUntil: 'domcontentloaded'
// });
//     await page.locator("label[for='departure']").click()
//     const dates = page.locator('.DayPicker-Day')
//     await expect(dates.first()).toBeVisible() 
//     const count = await dates.count()

//     // I have to go through each date thenget the price 
//     // if the price is 0 then dont consder 

//       const dateprices:{
//             date:String
//             price:number
//             index:number
//         }[]=[]

//     for(let i=0;i<count;i++){
//         const datecell = dates.nth(i)
//         // one whether the cell have price and whethe its enabled 

//         if(await datecell.getAttribute('aria-disabled')==='true'){
//                   continue;
//         }

//         const priceelement =  datecell.locator('.todayPrice')
//         if(await priceelement.count() === 0){
//             continue;
//         }

//         const pricetext = await priceelement.innerText()
//         const price = Number(pricetext.replace(/[^\d]/g,''))

//         if(price<=0 || !Number.isFinite(price)){
//             continue;
//         }
        
//         const accessibleLabel = await datecell.getAttribute('aria-label');

//         dateprices.push({
//             date: accessibleLabel ?? `Calendar index ${i}`,
//             price,
//             index: i
//         })


//     }

//     console.log(dateprices)
//      expect(dateprices.length).toBeGreaterThan(0);
//     const cheapest = dateprices.reduce((a,b)=> a.price<=b.price?a:b)
//     console.log(cheapest)
//     console.log(cheapest.price)
    
//     await dates.nth(cheapest.index).click()

//     })



// test.only("converting the number", async()=>{
//     const prilist = "$ 5,500.00"
//     const price = Number(prilist.replace(/[^\d.]/g,''))
//     console.log(price);
    
// })

// test("amazon", async({browser})=>{
// //const browser = await chromium.launch()
// const context = await browser.newContext()
// const page = await context.newPage()
//     await page.goto("https://www.amazon.in/")
//     await expect(page.getByPlaceholder("Search Amazon.in")).toBeVisible()
//     await page.getByPlaceholder("Search Amazon.in").fill("iphone 15")
//     await page.locator("//input[contains(@id,'search-submit')]").click()
//     const container = page.locator(".puis-card-container")

//     const pricedetails:{price:number,index:number,title:string}[]=[]

//     const count = Math.min(await container.count(),10)
//     console.log(count);

//     for(let i=0;i<count;i++){

//         const contain = container.nth(i)
//         const pricelocator = contain.locator('.a-price-whole').first()
//         const pricetext = await pricelocator.textContent()
//         const price = Number(pricetext?.replace(/[^\d]/g, ''));
//         //const price = Number(pricetext?.replace(/[^\d]/g,''))
//         if(!price){
//             continue;
//         }
//         const title = await contain.locator('a h2').textContent()
//         //page.locator(".puis-card-container").nth(0).locator('a h2')

//         pricedetails.push({
//             price,
//             title:title?? '',
//             index:i
//     })

//     }
//     const cheapest = pricedetails.reduce((a, b) => a.price < b.price ? a : b );
//     console.log(cheapest);

//     const cheapestproduct = container.nth(cheapest.index)

//     const [newpage] = await Promise.all([
//         context.waitForEvent('page'),
//         cheapestproduct.locator('a h2').click(),

//     ])

//     const productpage = newpage??page
//     //const producttitle = await newpage.locator("//span[contains(@id,'productTitle') and contains(@class,'product-title')]").textContent()
//     ////span[contains(@id,'productTitle') and contains(@class,'product-title')]
//    // console.log(producttitle);
//    // expect(producttitle).toBe(cheapest.title)
//     const productprice = await newpage.locator('span.a-price-whole:visible').first().textContent()
//     const newprice = Number(productprice?.replace(/['^\d.']/g,''))
//     console.log(newprice);
//     expect(newprice).toBe(cheapest.price)
    

// })

test("Flipcart", async({browser})=>{
//const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://www.amazon.in/")
await expect(page.getByPlaceholder("Search Amazon.in")).toBeVisible()
    await page.getByPlaceholder("Search Amazon.in").fill("samsung")
    await page.locator("//input[contains(@id,'search-submit')]").click()
//     const minSlider = page.locator("input[type='range']").nth(0);
//  const maxSlider = page.locator("input[type='range']").nth(1);
let currentminprice:any
let currentmaxprice:any
const minSlider = page.locator("input[aria-label='Minimum price']");

while (true) {
    const value = await minSlider.getAttribute("aria-valuetext");
     currentminprice = Number(value?.replace(/[^\d.]/g,''))
if(currentminprice>=500){
    break;
}
  console.log(`Current value: [${value}]`);
  await minSlider.press("ArrowRight");
}

const maxSlider = page.locator("input[aria-label='Maximum price']");

while (true) {
    const value = await maxSlider.getAttribute("aria-valuetext");
     currentmaxprice = Number(value?.replace(/[^\d.]/g,''))
if(currentmaxprice<=1100){

    break;
}
  await maxSlider.press("ArrowLeft");
}

await page.waitForTimeout(5000);
const results = page.locator("//div[contains(@cel_widget_id,'SEARCH_RESULTS')]")
const reviewblock = results.locator("//div[@data-cy='reviews-block']//span[contains(@class,'a-color-base')]")

const rating = await reviewblock.first().textContent()
const newrating = Number(rating?.replace(/[^\d.]/g,''))
console.log(newrating);

const pricetext = await results.locator('.a-price-whole').first().textContent()
const price = Number(pricetext?.replace(/[^\d]/g,''))
console.log(price);

if(price>=currentminprice && price<=currentmaxprice){

    console.log('working as expected');
}
expect(price).toBeGreaterThanOrEqual(currentminprice);
expect(price).toBeLessThanOrEqual(currentmaxprice);
//getting the rating of all items and then selecting the best one after cmparing the rating 
//4.3 is the rating then fiding the cheapest price 

})