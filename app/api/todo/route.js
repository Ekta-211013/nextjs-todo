import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';

const prisma = new PrismaClient();

export async function POST(request) {
  try {
    const data = await request.formData();
    const file = data.get('file');

    let filePath = null;

    if (file && file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer());
      const filename = `${Date.now()}_${file.name}`;
      await writeFile(`./public/${filename}`, buffer);
      filePath = `/${filename}`;
    }

    const todo = await prisma.todo.create({
      data: {
        work: data.get('work'),
        startDate: data.get('startDate'),
        endDate: data.get('endDate'),
        assignedTo: data.get('assignedTo'),
        userId: data.get('userId') || "690d7969203155f37cf965f2",
        file: filePath || "", // Prisma expects string, never null
      },
    });

    return NextResponse.json(todo);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    const todos = await prisma.todo.findMany();
    return NextResponse.json(todos);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
