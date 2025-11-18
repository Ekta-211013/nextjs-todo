
// import { PrismaClient } from '../app/generated/prisma';
// const prisma = new PrismaClient();

// async function main() {
    
//     // const user = await prisma.user.create({
//     //     data:{
//     //         name:'ekta',
//     //         email:'ektta@gmail.com'
//     //     }
//     // })
//    const user = await prisma.user.upsert({
//   where: { email: 'ektta@gmail.com' },
//   update: { name: 'Ektta Updated' },
//   create: { name: 'Ektta', email: 'ektta@gmail.com' },
// });

// // const del = await prisma.user.delete({
// //     where: {id:'690c6c5dd29d46662d3cfc6e'},
// // })

// await prisma.user.update({
//    where :{id:'690c6d8e6ccbfe21e064171d'},
//     data:{name:'anjali'}
// })

// const users = await prisma.user.findMany();
// console.log(users);
// }





// main().catch((e)=>console.log(e))
// .finally(()=>prisma.$disconnect())