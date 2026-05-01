from fastapi import APIRouter
router = APIRouter()
@router.get('/')
async def voice(): return {'status': 'ok'}
