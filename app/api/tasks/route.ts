import { NextResponse } from "next/server"

let tasks = [
  {
    id: 1,
    title: "Task 1",
    completed: false,   
  },
  {
    id: 2,
    title: "Task 2",
    completed: true,
  }
]

export async function GET() { 
    return NextResponse.json(tasks)
}


export async function POST(request: Request) {
    const body = await request.json()
    if (!body.title || typeof body.title !== "string" || body.title.trim() === "") {
        return NextResponse.json({ error: "Title is required" }, { status: 400 })
    }
    const newTask = {
        id: tasks.length + 1,
        title: body.title,
        completed: false,
    }
    tasks.push(newTask)
    return NextResponse.json(newTask, { status: 201 })
}