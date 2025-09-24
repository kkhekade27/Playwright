import { test, expect } from '@playwright/test';


test ('GET',async({request})=>{

    const requestUrl = 'https://api.restful-api.dev/objects';
    const response = await request.get(requestUrl);
    await expect(response.ok()).toBeTruthy();
    await expect(response.status()).toBe(200);
    await console.log(await response.json())

})


test('POST',async({request})=>{

    const requestUrl = 'https://api.restful-api.dev/objects';

    const data = {
      "name": "Samsung Pro 16",
      "data": {
      "year": 2025,
      "price": 15000,
      "CPU model": "Intel Core i9",
      "Hard disk size": "1 TB"
   }
}
    const response = await request.post(requestUrl, {data});
    const responsebody = await response.json();
    console.log  ('id:', responsebody.id);
    console.log  ('body', responsebody);
    await expect(response.ok()).toBeTruthy();
    await expect(response.status()).toBe(200);
 
    
})

test('PUT',async({request})=>{

    const requestUrl = 'https://api.restful-api.dev/objects/ff8081819782e69e019972d02d4f025d';

    const data = {
      "name": "Apple MacBook Pro 16",
      "data": {
      "year": 2024,
      "price": 50000,
      "CPU model": "Intel Core i9",
      "Hard disk size": "1 TB",
      "color": "silver"
   }
}
    const response = await request.put(requestUrl, {data});
    const responsebody = await response.json();
    console.log  ('id:', responsebody.id);
    console.log  ('body', responsebody);
    await expect(response.ok()).toBeTruthy();
    await expect(response.status()).toBe(200);
 
    
})

test ('PATCH',async({request})=>{

    const requestUrl = 'https://api.restful-api.dev/objects/ff8081819782e69e019972d02d4f025d';

    const data = {
   "name": "Apple MacBook Pro 16",
   "data": {
      "year": 2040,
   }

}
    const response = await request.patch(requestUrl, {data});
    const responsebody = await response.json();
    console.log  ('id:', responsebody.id);
    console.log  ('body', responsebody);
    await expect(response.ok()).toBeTruthy();
    await expect(response.status()).toBe(200);
 
    
})

// test ('DELETE',async({request})=>{

//     const requestUrl = 'https://api.restful-api.dev/objects/ff8081819782e69e019972c98c760245';

//     const response = await request.delete(requestUrl);
//     const responsebody = await response.json();
//     console.log  ('id:', responsebody.id);
//     console.log  ('body', responsebody);
//     await expect(response.ok()).toBeTruthy();
//     await expect(response.status()).toBe(200);
 
    
// })