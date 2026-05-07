import { NextResponse } from "next/server";

import { products } from "@/lib/products"; // Notice the '/' after the '@'

//Get API based on ID
export async function GET(request: Request, { params }: { params:Promise< { id: string }> }  ) {
     const id = await params.then(p => p.id);
    const product = products.find(p => p.id === parseInt(id));
    if (!product) {
        return NextResponse.json({ message: "Product not found" }, { status: 404 });
    }
    return NextResponse.json(product);
}

//PATCH API based on ID

export async function PATCH(request: Request, { params }: { params:Promise< { id: string }> }  ) {
     const {id} = await params
    const product = products.find(p => p.id === parseInt(id));
   
    const body = await request.json();
    const postIndex = products.findIndex(p => p.id === parseInt(id));
    if (postIndex === -1) {
        return NextResponse.json({ message: "Product not found" }, { status: 404 });
    }
    // Object.assign(product, body);
    if(body.name !== undefined){
        products[postIndex].name = body.name;
    }
    if(body.category !== undefined){
        products[postIndex].category = body.category;
    }
    return NextResponse.json({ message: "Product updated successfully", data: products[postIndex] }, { status: 200  });
}

//PUT API based on ID
export async function PUT(request: Request, { params }: { params:Promise< { id: string }> }  ) {
     const {id} = await params
    const product = products.find(p => p.id === parseInt(id));  
    const body = await request.json();
    const postIndex = products.findIndex(p => p.id === parseInt(id));
    if (postIndex === -1) {
        return NextResponse.json({ message: "Product not found" }, { status: 404 });
    }
    products[postIndex] = {
        id: parseInt(id),
        name: body.name,
        category: body.category
    }
    return NextResponse.json({ message: "Product updated successfully", data: products[postIndex] }, { status: 200  });
}


// DELETE API based on ID
export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const postIndex = products.findIndex(p => p.id === parseInt(id));
    if (postIndex === -1) {
        return NextResponse.json({ message: "Product not found" }, { status: 404 });
    }
    products.splice(postIndex, 1);
    return NextResponse.json({ message: "Product deleted successfully" }, { status: 200 });
}
