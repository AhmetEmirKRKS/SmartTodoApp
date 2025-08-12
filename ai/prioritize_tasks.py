from datetime import datetime
import re

class TaskPrioritizer:
    def __init__(self):
        
        self.high_priority_keywords = ["acil", "hemen", "önemli", "kritik", "urgent", "critical"]
        self.medium_priority_keywords = ["plan", "toplantı", "proje", "meeting", "project"]

    def prioritize_task(self, title: str, description: str = "", deadline: str = None) -> str:
     
        text = f"{title} {description}".lower()
        
        
        for keyword in self.high_priority_keywords:
            if keyword in text:
                return "yüksek"
                
        
        if deadline:
            try:
                deadline_date = datetime.fromisoformat(deadline.replace("Z", ""))
                days_until_deadline = (deadline_date - datetime.now()).days
                if days_until_deadline <= 2:
                    return "yüksek"
                elif days_until_deadline <= 7:
                    return "orta"
            except ValueError:
                pass
                
       
        for keyword in self.medium_priority_keywords:
            if keyword in text:
                return "orta"
                
        
        return "düşük"