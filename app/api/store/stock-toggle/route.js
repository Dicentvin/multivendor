//toggle product in stock

import { error } from "console"
import { NextResponse } from "next/server"


export async function POST(request) {

    try {
        const {userId}=getAuth()
        const {productId}=await request.json()

        if(!productId){
            return NextResponse.json({error:"missing details:productId"},{status:400})
        }
        const storeId=await authSeller(userId)
        if(!storeId){
            return NextResponse.json({error:'not authorized'}, {status:401})
        }

        // check if the product exist
          const product=await prisma.product.findFirst({
            where:{id:productId, storeId}
          })
          if(!product){
            return NextResponse.json({error:"No Product"}, {status:404})
          }
          await prisma.product.update({
            where:{id:productId}
            data:{instock:!product.instock}
          })

          return NextResponse.json({message: "Product stock successfully updated"})
        
    } catch (error) {
        console.error(error)

        NextResponse.json({error:error.code || error.message}, {status:404})
        
    }
    
}