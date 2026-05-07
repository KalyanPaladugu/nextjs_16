import { NextResponse } from "next/server";

 let products= [
    { id: 1, name: "React Course", category: "react" },
    { id: 2, name: "Angular Course", category: "angular" },
    { id: 3, name: "Vue Course", category: "vue" },
    { id: 4, name: "Node.js Course", category: "node" }
    
]

//Get API Route
export async function GET(request: Request) {
    return NextResponse.json(products);
}

//Post API Route
export async function POST(request: Request) {
    const body = await request.json();
    const newProduct = {
        id: products.length + 1,
        name: body.name,    
        category: body.category
    }
    products.push(newProduct);
    return NextResponse.json({ message: "Product created successfully",
         data: body },{ status: 201 });

}