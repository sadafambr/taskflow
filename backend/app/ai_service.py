from openai import OpenAI
import os
from typing import List, Dict
from datetime import datetime
from dotenv import load_dotenv

load_dotenv()

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def generate_weekly_summary(tasks: List[Dict]) -> Dict:
    """
    Generate a weekly summary using OpenAI GPT
    """
    
    # Separate tasks by status
    completed = [t for t in tasks if t['status'] == 'Completed']
    pending = [t for t in tasks if t['status'] in ['Todo', 'In Progress']]
    overdue = []
    
    for t in tasks:
        if t.get('deadline') and t['status'] != 'Completed':
             try:
                 # diverse ISO formats handling might be needed but assuming standard iso
                 deadline = datetime.fromisoformat(t['deadline'].replace('Z', '+00:00'))
                 if deadline < datetime.now().replace(tzinfo=deadline.tzinfo):
                     overdue.append(t)
             except:
                 pass # safe fallback
    
    # Build context for OpenAI
    prompt = f"""You are a productivity assistant analyzing a user's task management data for the past week.

COMPLETED TASKS ({len(completed)}):
{format_tasks(completed)}

PENDING TASKS ({len(pending)}):
{format_tasks(pending)}

OVERDUE TASKS ({len(overdue)}):
{format_tasks(overdue)}

Please provide:
1. A brief weekly summary (2-3 sentences) highlighting accomplishments and current workload
2. Top 3 prioritized action items for the upcoming week based on urgency and importance
3. One productivity insight or recommendation

Keep the response concise, motivating, and actionable. Format as JSON with keys: summary, action_items (array), insight"""

    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a helpful productivity assistant that analyzes tasks and provides actionable insights."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
            max_tokens=500
        )
        
        result = response.choices[0].message.content
        
        try:
            import json
            # Handle potential markdown code blocks in response
            if "```json" in result:
                result = result.split("```json")[1].split("```")[0].strip()
            elif "```" in result:
                result = result.split("```")[1].split("```")[0].strip()
                
            parsed = json.loads(result)
            return {
                "summary": parsed.get("summary", result),
                "action_items": parsed.get("action_items", []),
                "insight": parsed.get("insight", "")
            }
        except Exception as e:
            return {
                "summary": result,
                "action_items": [],
                "insight": ""
            }
            
    except Exception as e:
        print(f"Error calling OpenAI: {e}")
        return {
            "summary": f"Unable to generate summary. You have {len(completed)} completed tasks and {len(pending)} pending tasks.",
            "action_items": ["Review pending tasks", "Focus on high-priority items", "Update task statuses"],
            "insight": "Keep up the great work!"
        }

def format_tasks(tasks: List[Dict]) -> str:
    """Format tasks for the prompt"""
    if not tasks:
        return "None"
    
    formatted = []
    # Limit to 15 tasks to avoid token limits
    for task in tasks[:15]:
        deadline_str = ""
        if task.get('deadline'):
            deadline_str = f" (Due: {task['deadline']})"
        formatted.append(f"- [{task['priority']}] {task['title']} - {task['category']}{deadline_str}")
    
    return "\n".join(formatted)
