from fastapi import FastAPI
from pydantic import BaseModel
from prioritize_tasks import TaskPrioritizer
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TaskInput(BaseModel):
    title: str
    description: str | None = None
    deadline: str | None = None


prioritizer = TaskPrioritizer()

@app.post("/prioritize")
async def prioritize_task(task: TaskInput):
    priority = prioritizer.prioritize_task(task.title, task.description or "", task.deadline)
    return {"priority": priority}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)