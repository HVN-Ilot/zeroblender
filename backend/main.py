from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Zero Blender API",
    description="Backend образовательной платформы Zero Blender",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Zero Blender API is running!",
        "status": "success"
    }

@app.get("/api/courses")
def get_courses():
    return {
        "courses": [
            {
                "id": 1,
                "title": "Blender с нуля",
                "description": "Полный курс Blender для начинающих",
                "lessons": 3,
                "lesson_list": [
                    {
                        "id": 1,
                        "title": "Знакомство с Blender",
                        "description": "Что такое Blender и для чего он нужен."
                    },
                    {
                        "id": 2,
                        "title": "Установка Blender",
                        "description": "Как скачать и установить программу."
                    },
                    {
                        "id": 3,
                        "title": "Интерфейс Blender",
                        "description": "Знакомство с основными инструментами."
                    }
                ]
            }
        ]
    }
