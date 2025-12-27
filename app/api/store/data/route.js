import { error } from "console"
import { NextResponse } from "next/server"


export async function  GET(request) {
    try {

        //get store username from query params

        const {searchParams}=new URL(request.url)
        const username=searchParams.get('username').toLocaleLowerCase()

        if(!username){
            return NextResponse({error:"missing username"}, {status:401})
        }
        const store=await prisma.store.findUnique({
            where:{username, isActive:true},
            includes:{Product:{includes:{rating:true}}}
        })
         if(!store){
            return NextResponse({error:"store not found"}, {status:401})
        }
         return NextResponse({store}, {status:200})

    } catch (error) {
        
    }
}