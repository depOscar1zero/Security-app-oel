async function test() {
    try {
        console.log('Fetching products...');
        const res = await fetch('http://localhost:9112/api/products');
        if (!res.ok) throw new Error(`API status: ${res.status}`);
        
        const data = await res.json();
        const products = data.data.products;
        console.log(`Found ${products.length} products.`);
        
        if (products.length > 0) {
            const p = products.find(x => x.image);
            if (p) {
                console.log('Testing product:', p.name);
                console.log('Image field value:', p.image);
                
                const imgUrl = `http://localhost:9112/img/products/${p.image}`;
                console.log('Constructed URL:', imgUrl);
                
                const imgRes = await fetch(imgUrl);
                if (imgRes.ok) {
                    console.log('✅ Image found! Status:', imgRes.status);
                    console.log('Content-Type:', imgRes.headers.get('content-type'));
                } else {
                    console.error('❌ Image fetch failed. Status:', imgRes.status);
                    const text = await imgRes.text();
                    console.error('Response body:', text.substring(0, 100)); // Show preview
                }
            } else {
                console.log('No products have an image set.');
            }
        }
    } catch (e) {
        console.error('Error:', e.message);
    }
}
test();
