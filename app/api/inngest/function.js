import { inngest } from "./client";

export const syncUserCreation = inngest.createFunction(
  { id: "user.created.handler" },
  { event: "user/created" },
  async ({ event }) => {
   const {data}=event
   await prisma.user.create({
    data:{
        id:data.id
        email:data.email_address[0].email_address,
        name: `${data.first_name} ${data.last_name}`,
        image:data.image_url
        }
   })
  },
);



export const syncUserUpdation = inngest.createFunction(
  { id: "user.created.handler" },
  { event: "user/created" },
  async ({ event }) => {
   const {data}=event
   await prisma.user.update({
    where:{id:data.id},
     data:{
        
        email:data.email_address[0].email_address,
        name: `${data.first_name} ${data.last_name}`,
        image:data.image_url
        }
   })
  },
);


export const syncUserDeletion = inngest.createFunction(
  { id: "user.created.handler" },
  { event: "user/created" },
  async ({ event }) => {
   const {data}=event
   await prisma.user.delete({
    where:{id:data.id},

   })
  },
);