const axios = require('axios');

async function test() {
    try {
        console.log('Fetching products...');
        const res = await axios.get('http://localhost:9112/api/products');
        // Check structure based on earlier files: res.data.data.products
        const products = res.data.data.products;
        console.log(`Found ${products.length} products.`);
        
        if (products.length > 0) {
            // Find one with an image
            const p = products.find(x => x.image);
            if (p) {
                console.log('Testing product:', p.name);
                console.log('Image field value:', p.image);
                
                const imgUrl = `http://localhost:9112/img/products/${p.image}`;
                console.log('Constructed URL:', imgUrl);
                
                try {
                    const imgRes = await axios.get(imgUrl);
                    console.log('✅ Image found! Status:', imgRes.status);
                    console.log('Content-Type:', imgRes.headers['content-type']);
                } catch (e) {
                    console.error('❌ Image fetch failed:', e.message);
                    if (e.response) {
                        console.error('Status:', e.response.status);
                        console.error('Data:', e.response.data);
                    }
                }
            } else {
                console.log('No products have an image set.');
            }
        }
    } catch (e) {
        console.error('API fetch failed:', e.message);
        if(e.response) console.error('API Status:', e.response.status);
    }
}

test();
