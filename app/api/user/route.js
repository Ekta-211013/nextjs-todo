
// import {PrismaClient} from '../../generated/prisma/client';

import { PrismaClient } from '@prisma/client';
import { NextResponse} from 'next/server'

const prisma =  new PrismaClient();

export async function POST(request){
const user = await prisma.user.create({
    data:{
        name:'kingsukh',
        email:'kingsukh@gmail.com',
    },
})
return NextResponse.json(user);
}

export async function GET() {
    const users = await prisma.user.findMany();

    console.log(users)
    return NextResponse.json(users)
}

