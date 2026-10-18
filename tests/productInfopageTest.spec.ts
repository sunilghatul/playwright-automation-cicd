import {test, expect} from '../src/fixtures/pageFixtures'


test.beforeEach('launch the login page', async ({loginPage})=>{

    await loginPage.gotoLoginPage('/opencart/index.php?route=account/login');
    await loginPage.doLogin(process.env.EMAIL!, process.env.PASSWORD!);

})

test('search and check products', async ({productInfopage})=>{

    const productnamess = await productInfopage.getProducts('macbook');
    expect(productnamess).toStrictEqual(["MacBook", "MacBook Air", "MacBook Pro"]);
    expect(productnamess.length).toBe(3);

});


test ('click on MacBook Pro and get details' , async ({productInfopage})=>{

    const productnamess = await productInfopage.getProducts('macbook');
    expect(productnamess).toStrictEqual(["MacBook", "MacBook Air", "MacBook Pro"]);
    expect(productnamess.length).toBe(3);

    let productHead = await productInfopage.getProductHeader();
    console.log(productHead)
    let data = await productInfopage.getProductMetaData();
    console.log(data);
    let pricedata = await productInfopage.getProductPricing();
    console.log(pricedata);

   // expect(productHead).toBe('MacBook Pro');
})