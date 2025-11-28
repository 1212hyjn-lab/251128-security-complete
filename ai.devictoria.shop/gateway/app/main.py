from fastapi import FastAPI, APIRouter
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

app = FastAPI()

# CORS 설정
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 모든 오리진 허용
    allow_credentials=True,
    allow_methods=["*"],  # 모든 HTTP 메서드 허용
    allow_headers=["*"],  # 모든 헤더 허용
)

# 메인 라우터 생성
main_router = APIRouter()

@main_router.get("/")
async def root():
    return {"message": "Gateway API", "version": "0.1.0"}

# Chatbot 서브라우터 생성
chatbot_router = APIRouter(prefix="/chatbot", tags=["chatbot"])

@chatbot_router.get("/")
async def chatbot_root():
    return {"message": "Chatbot Service API", "version": "0.1.0"}

# Crawler 서브라우터 생성
crawler_router = APIRouter(prefix="/crawler", tags=["crawler"])

@crawler_router.get("/bugsmusic")
async def get_bugs_music():
    """Bugs Music 실시간 차트 크롤링 (프록시)"""
    import httpx
    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            response = await client.get("http://crawlerservice:9001/bugsmusic")
            return response.json()
        except Exception as e:
            return {"error": f"크롤러 서비스 호출 실패: {str(e)}"}

@crawler_router.get("/danawa")
async def get_danawa_tv():
    """다나와 TV 상품 목록 크롤링 (프록시)"""
    import httpx
    async with httpx.AsyncClient(timeout=60.0) as client:  # Selenium은 시간이 더 걸릴 수 있음
        try:
            response = await client.get("http://crawlerservice:9001/danawa")
            return response.json()
        except Exception as e:
            return {"error": f"크롤러 서비스 호출 실패: {str(e)}"}

# 서브라우터를 메인 라우터에 연결
main_router.include_router(chatbot_router)
main_router.include_router(crawler_router)

# 라우터를 앱에 포함
app.include_router(main_router)

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=9000)

