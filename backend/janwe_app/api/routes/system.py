from fastapi import APIRouter
router = APIRouter()
@router.get('/')
async def system(): return {'status': 'ok'}
