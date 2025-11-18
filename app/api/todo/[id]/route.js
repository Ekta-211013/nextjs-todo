
import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function DELETE(request,{params}){
     //console.log("params = ",{params})
 const {id} = await params
 //console.log("ids =" ,id)
 const deletedTodo = await prisma.todo.delete({
    where:{id}
 })
 return NextResponse.json({message:'todo delete successful'},{status:200})
}


export async function PATCH(request ,{params}) {
    const {id} = await params;

    const form = await request.formData();
    //console.log(body)

//const { work, startDate, endDate, assignedTo } = body;
       const work = form.get("work");
       const startDate = form.get("startDate");
       const endDate = form.get("endDate");
       const assignedTo = form.get("assignedTo");


    const edit = await prisma.todo.update({
        where :{id},
     data:{     
      ...(work && { work }),
      ...(startDate && { startDate }),
      ...(endDate && { endDate }),
      ...(assignedTo && { assignedTo }),
     }
    })
    //console.log(edit)
    return NextResponse.json({message:'update successfull ',todo:edit},{status:200})
}

export async function GET(request , {params}){
     try{
        const {id} =await params
        const getodo = await prisma.todo.findUnique({
        where:{id}
    });
    return NextResponse.json(getodo ,{status:200});
}
     catch(error){
        console.log(error);
       return NextResponse.json({ error: "get todo error" }, { status: 500 });

     }

     }


