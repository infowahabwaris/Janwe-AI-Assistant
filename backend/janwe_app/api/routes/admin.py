from fastapi import APIRouter
router = APIRouter()
@router.get('/')
async def admin(): return {'status': 'ok'}
