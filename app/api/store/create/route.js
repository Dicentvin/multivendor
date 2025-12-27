

// create stores

import { error } from "console"
import { optimizeImage } from "next/dist/server/image-optimizer"
import { NextResponse } from "next/server"

export async function Post(request) {
    try {


        const {userId}=GetAuth(request)
        //Get the data from the form
        const formData=await request.formData()
        const name=formData.get("name")
        const username=formData.get("username")
        const description=formData.get("username")
        const email=formData.get("username")
        const contact=formData.get("username")
        const address=formData.get("username")
        const image=formData.get("username")

        if(!name || !username || !description || !email || !contact || !address || !image){
            return NextResponse.json({error:"Missing store info"}, {status:400})
        }
        //check if the user has already resgistered a store
        const store=await prisma.store.findFirst({
            where:{userId:userId}
        })
        //if the store is already registered return the status of the store
        if(store){
            return NextResponse.json({status:store.status})
        }
        //check if the user is already taken
        const isUsernameTaken=await prisma.store.findFirst({
            where :{username:username.toLowerCase()}
        })
        if(isUsernameTaken){
            return NextResponse.json({
                error:"username is already taken"
            }, {status:400})
        }
        //image upload to imageKit 

        const newStore=await prisma.store.create({
            data:{
                name, email, username, description,image, address, contact, userId, logo:optimizeImage 
            }
        })
        //link store to the user
        await prisma.user.update({
            where:{id:userId},
            data:{store:{connect:{id:newStore}}}
        })
        NextResponse.json({message:"applied, waiting for approval"})
    } catch (error) {
        NextResponse.json({error:error.code||error.message})
        
    }
    
}

// check if a user have already registered a store if yes send the  status of the store

export async function GET(request) {
    try {
        const userId=GetAuth()
          //check if the user has already registered a store
        const store=await prisma.store.findFirst({
            where:{userId:userId}
        })

         //if the store is already registered return the status of the store
        if(store){
            return NextResponse.json({status:store.status})
        }
         return NextResponse.json({status:'Not registered'})
    } catch (error) {
    NextResponse.json({error:error.code||error.message})

        
    }
    
}