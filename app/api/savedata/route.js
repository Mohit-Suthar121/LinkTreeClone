
import bitTree from '@/models/bitTreeSchema.js'
import connectDb from '../../../lib/BitTreeDb';
import { NextResponse } from 'next/server';
export async function POST(req) {
    try {
        const data = await req.json();
        console.log("Data received successfully and the data is: ", data);
        await connectDb();

        const toAddData = new bitTree({
            username: data.username,
            links: data.links,
            imageurl: data.imageurl,
            description: data.description,
        })
        
        await toAddData.save();
        console.log("new user created and the user is: ", toAddData);
        return NextResponse.json({
            message: "Data received and saved successfuly!",
            data: toAddData
        },
            { status: 200 }
        )

    }
    catch (error) {
        console.error("the actual error is: ",error)
        if (error.code == 11000) {
            console.log("yes it's an unique username error!")
            return NextResponse.json({ error: "Username has to be unique" }, { status: 409 })
        }
        else if (error.name == "ValidationError") {
            return NextResponse.json({ error: "Please fill required Fields" }, { status: 400 })
        }
        return NextResponse.json({
            error: "Something went wrong"
        }, { status: 500 })
    }
}