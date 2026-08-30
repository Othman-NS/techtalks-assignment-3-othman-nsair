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

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const taskId = Number(id)

  const task = tasks.find((task) => task.id === taskId)

  if (!task) {
    return NextResponse.json(
      { error: "Task not found" },
      { status: 404 }
    )
  }

  return NextResponse.json(task)
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const taskId = Number(id)

  const task = tasks.find((task) => task.id === taskId)

  if (!task) {
    return NextResponse.json(
      { error: "Task not found" },
      { status: 404 }
    )
  }

  const body = await request.json()

  if (
    body.title !== undefined &&
    (typeof body.title !== "string" || body.title.trim() === "")
  ) {
    return NextResponse.json(
      { error: "Title must be a non-empty string" },
      { status: 400 }
    )
  }

  if (
    body.completed !== undefined &&
    typeof body.completed !== "boolean" 
  ) {
    return NextResponse.json(
      { error: "Completed must be a boolean" },
      { status: 400 }
    )
  }

  if (body.title !== undefined) {
    task.title = body.title
  }

  if (body.completed !== undefined) {
    task.completed = body.completed
  }

  return NextResponse.json({
    data: task,
  })
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const taskId = Number(id)

  const taskIndex = tasks.findIndex((task) => task.id === taskId)

  if (taskIndex === -1) {
    return NextResponse.json(
      { error: "Task not found" },
      { status: 404 }
    )
  }

  const deletedTask = tasks[taskIndex]

  tasks.splice(taskIndex, 1)

  return NextResponse.json({
    message: "Task deleted successfully",
    data: deletedTask,
  })
}