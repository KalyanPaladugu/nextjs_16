import { NextResponse } from "next/server";
import { products } from "@/lib/products"; // Notice the '/' after the '@'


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