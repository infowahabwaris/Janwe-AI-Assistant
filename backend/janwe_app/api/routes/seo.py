from fastapi import APIRouter
router = APIRouter()
@router.get('/')
async def seo(): return {'status': 'ok'}
