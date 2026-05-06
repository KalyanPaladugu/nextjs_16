import Link from "next/link";

interface ProductPageProps {
    searchParams: {
        category?: string;
        sort?: string;

    }
}

const products = [
    { id: 1, name: "Product 1", category: "electronics", price: 100 },
    { id: 2, name: "Product 2", category: "clothing", price: 50 },
    { id: 3, name: "Product 3", category: "electronics", price: 200 },
    { id: 4, name: "Product 4", category: "clothing", price: 80 },
];

export default async function ProductPage({ searchParams }: ProductPageProps) {
    const { category, sort } = await searchParams;
    let filtered=products;
    if (category) {
        filtered = filtered.filter(product => product.category === category);
    }
    if (sort === "asc") {
        filtered = filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "desc") {
        filtered = filtered.sort((a, b) => b.price - a.price);
    }
    return (
        <>
        <div>
            <h1>Product Page</h1>
           <Link href="/products?category=electronics&sort=asc" style={{padding:'12px',gap:'12px'}}>Electronics Asc</Link>
           <Link href="/products?category=electronics&sort=desc" style={{padding:'12px',gap:'12px'}}>Electronics Desc</Link>
           <Link href="/products?category=clothing&sort=asc" style={{padding:'12px',gap:'12px'}}>Clothing Asc</Link>
           <Link href="/products?category=clothing&sort=desc" style={{padding:'12px',gap:'12px'}}>Clothing Desc</Link>  
        </div>
        <ul>
            {filtered.map(product => (
                <Link key={product.id} href={`/products/${product.id}`} style={{padding:'12px',gap:'12px'}}>
                    {product.name} - {product.category} - ${product.price}
                </Link>
            ))}
        </ul>
        </>

    )   
}