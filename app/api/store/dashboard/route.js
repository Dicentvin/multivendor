


//Get dashboard data for a seller (total earnings, total orders. total products)

import { NextResponse } from "next/server"

export async function  GET(request) {


    try {

      const {userId}=getAuth(request)
      const {storeId}=await authSeller(storeId)
      

      //get all orders for a seller

      const orders=await prisma.orders.findMany({where:{storeId}})
      //get all the products
      const products=await prisma.products.findMany({where:{storeId}})

      //products rating

      const ratings=await prisma.ratings.findMany({where:{productId:{in:products.map(product===product.id)}},
      includes:{user:true, product:true}
    })

    const dashboardData={
        ratings,
        totalOrders:orders.length,
        totalEarnings:Math.round(orders.reduce((acc, order)=> acc+orders.total,0)),totalProduct:products.length
    } 

    return NextResponse({dashboardData})
        
    } catch (error) {
        
    }
    
}