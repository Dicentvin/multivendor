// Add new Product to the database

import { error } from "console"
import { NextResponse } from "next/server"



export async function  POST(request){
    try {

        const {userId}=getAuth(request)
        const {storeId}=await authSeller(userId)
        
    if(!storeId){

        return NextResponse.json({error:"Not authorized"}, {status:401})
    }

    //get data from the form

    const forData=await request.formData()
    const name=formData.get("name")
        const category=formData.get("category")
        const description=formData.get("description")
        
        const mrp=Number(formData.get("mrp"))
        const price=Number(formData.get("price"))
       
        const image=formData.getAll("images")

        if(!name || !category || !description || !mrp || !price || !Images.length<1){
            return NextResponse.json({error:"Not authorized"}, {status:401})
        }
        // upload images to the imagekit

        await prisma.product.create({
            name,
            description,
            category,
            mrp,
            price, images,
            storeId
        })
        return NextResponse.json({message:"Product is added successfully"})
    } catch (error) {
        NextResponse.json({error:error.code||error.message})
        
    }

}


// get all a product for a seller

export async function GET( request){
    try {

        const {userId}= getAuth(request)
        const {storeId} =await authSeller(userId)
             if(!store){
                return NextResponse.json({status:'Not registered'},{status:401})
        }
         
        const products=await prisma.product.findMany({where:{storeId}})
        return NextResponse.json({products})


        
    } catch (error) {
        NextResponse.json({error:error.code||error.message})
        
    }
}