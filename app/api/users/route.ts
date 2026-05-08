import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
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

export async function PUT(req:any) {
  const db = await connectDB();
  const body = await req.json();

  const { id, name, email } = body;

  const result = await db.collection("users").updateOne(
    { _id: new ObjectId(id) },
    {
      $set: {
        name,
        email,
      },
    },
  );

  return NextResponse.json({
    message: "User Updated using PUT API",
    data: result,
  });
}

export async function PATCH(req) {
  const db = await connectDB();
  const body = await req.json();

  const { id, ...updatedFields } = body;

  if (!id) {
    return NextResponse.json({ error: "ID Required" }, { status: 400 });
  }

  const result = await db.collection("users").updateOne(
    { _id: new ObjectId(id) },
    {
      $set: updatedFields,
    },
  );

  return NextResponse.json({
    message: "User Updated using PATCH API",
    data: result,
  });
}

export async function DELETE(req:any){
    try{
        const db = await connectDB();
        const body = await req.json();

        const {id} = body;

        const result = await db.collection("users").deleteOne({
            _id: new ObjectId(id)
        });

        if(result.deletedCount === 0){
            return NextResponse.json({
                message: "User Not found"
            })
        }

        return NextResponse.json({
            message:"User deleted Successfully"
        })
    } catch(error:any){
        return NextResponse.json({
            message:"Error deleting user",
            error: error.message
        })
    }
}