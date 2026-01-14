from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from .. import database, models, schemas, auth, ai_service

router = APIRouter(prefix="/api/ai", tags=["ai"])

@router.get("/summary", response_model=schemas.AISummaryResponse)
def get_weekly_summary(
    current_user: models.User = Depends(auth.get_current_user),
    db: Session = Depends(database.get_db)
):
    """Generate AI-powered weekly summary for the current user"""
    
    # Get tasks from the last 7 days
    week_ago = datetime.utcnow() - timedelta(days=7)
    
    # We want ALL relevant tasks (completed in last week, or pending/overdue)
    # Actually, the requirement says "task management data for the past week"
    # But usually a summary includes current pending tasks too.
    # Let's fetch all tasks for simplicity in this context, or maybe just active + recently completed.
    
    tasks = db.query(models.Task).filter(
        models.Task.user_id == current_user.id
    ).all()
    
    # Filter for relevant tasks in python to be safe or refine query
    # "past week" usually implies:
    # 1. Completed in last 7 days
    # 2. Created in last 7 days
    # 3. Currently Todo/In Progress (regardless of creation)
    
    relevant_tasks = []
    for task in tasks:
        is_recent = task.created_at >= week_ago
        is_completed_recently = (task.status == 'Completed' and task.updated_at >= week_ago)
        is_pending = task.status in ['Todo', 'In Progress']
        
        if is_recent or is_completed_recently or is_pending:
            relevant_tasks.append(task)
            
    # Convert to dictionaries
    task_data = [
        {
            "title": task.title,
            "description": task.description,
            "category": task.category,
            "priority": task.priority,
            "status": task.status,
            "deadline": task.deadline.isoformat() if task.deadline else None
        }
        for task in relevant_tasks
    ]
    
    # Generate summary using OpenAI
    result = ai_service.generate_weekly_summary(task_data)
    
    return result
