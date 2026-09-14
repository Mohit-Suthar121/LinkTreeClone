import { NextResponse } from "next/server";
import cloudinary from "../../../lib/cloudinary";

export async function POST(req) {
    try {
        const formData = await req.formData();
        const file = formData.get("file");

        // check if the file is provided or not
        if (!file) {
            return NextResponse.json(
                { message: "no file provided" },
                { status: 400 }
            )
        }

        // validate the file if it's only an image or not
        if (!file.type.startsWith('image/')) {
            return NextResponse.json(
                { message: "file should be image only" },
                { status: 400 }
            )
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const uploadRespone = await new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                { folder: "bittree_profiles" },
                (error,result)=>{
                    if(error) reject(error);
                    else resolve(result);
                }
            );
            uploadStream.end(buffer)
        })

        return NextResponse.json(
            {
                message:"file uploaded successfully!",
                url:uploadRespone.secure_url
                
            },
            {status:200}
        )




    } catch (error) {
        console.error("Cloudinary upload error",error);
        return NextResponse.json(
            {message:"cloudinary upload error"},
            {status:500}
        )
    }

}