import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";

export async function GET(){
    const db = await connectDB();

    const users = await db
        .collection("users")
        .find({})
        .toArray();

        return NextResponse.json(users);
}

export async function POST(request: Request){
    const db = await connectDB();

    const body = await request.json();  
    const result = await db
        .collection("users")
        .insertOne(body);   

    return NextResponse.json({ message: "User created successfully", data: result }, { status: 201 });
}