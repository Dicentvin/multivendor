

export async function GET(request) {

    try {

        const {userId}=getAuth(request)
        const isSeller =await authSeller(userId)

        if(!isSeller){
            return NextResponse.json({error:'not authorised'}, {status:401})
        }
        const storeInfo=await prisma.store.findUnique({where:{userId}})

        return NextResponse.json({isSeller, storeInfo})
        
    } catch (error) {

          console.error(error)
        
                NextResponse.json({error:error.code || error.message}, {status:404})
        
    }
    
}