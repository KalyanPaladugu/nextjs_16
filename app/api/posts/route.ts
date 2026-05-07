import { NextResponse } from "next/server";

 const products= [
    { id: 1, name: "React Course", category: "react" },
    { id: 2, name: "Angular Course", category: "angular" },
    { id: 3, name: "Vue Course", category: "vue" },
    { id: 4, name: "Node.js Course", category: "node" }
    
]

export async function GET(request: Request) {
    return NextResponse.json(products);
}