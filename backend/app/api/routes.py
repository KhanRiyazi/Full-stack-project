from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime

from app.db.database import get_db
from app.services.student_service import StudentService
from app.schemas.student import (
    StudentCreate, StudentResponse, DigitalCardResponse,
    AttendanceCreate, GradeCreate, BehaviorCreate,
    PrincipalDashboard, MLPredictionResponse
)

router = APIRouter()

# Student Management Endpoints
@router.post("/students/", response_model=StudentResponse, tags=["Students"])
def create_student(student: StudentCreate, db: Session = Depends(get_db)):
    """Create a new student with digital card"""
    service = StudentService(db)
    existing = db.query(service.get_student.__class__).filter(
        service.get_student.__class__.email == student.email
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    return service.create_student(student.dict())

@router.get("/students/", response_model=List[StudentResponse], tags=["Students"])
def get_students(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    db: Session = Depends(get_db)
):
    """Get all students with pagination"""
    service = StudentService(db)
    return service.get_all_students(skip=skip, limit=limit)

@router.get("/students/{student_id}", response_model=StudentResponse, tags=["Students"])
def get_student(student_id: int, db: Session = Depends(get_db)):
    """Get specific student by ID"""
    service = StudentService(db)
    student = service.get_student(student_id)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    return student

@router.put("/students/{student_id}", response_model=StudentResponse, tags=["Students"])
def update_student(student_id: int, student: StudentCreate, db: Session = Depends(get_db)):
    """Update student information"""
    service = StudentService(db)
    updated_student = service.update_student(student_id, student.dict())
    if not updated_student:
        raise HTTPException(status_code=404, detail="Student not found")
    return updated_student

@router.delete("/students/{student_id}", tags=["Students"])
def delete_student(student_id: int, db: Session = Depends(get_db)):
    """Delete a student"""
    service = StudentService(db)
    if not service.delete_student(student_id):
        raise HTTPException(status_code=404, detail="Student not found")
    return {"message": "Student deleted successfully"}

# Digital Card Endpoints
@router.get("/digital-card/{student_id}", response_model=DigitalCardResponse, tags=["Digital Card"])
def get_digital_card(student_id: int, db: Session = Depends(get_db)):
    """Get student digital card information"""
    service = StudentService(db)
    card = service.get_digital_card(student_id)
    if not card:
        raise HTTPException(status_code=404, detail="Student not found")
    return card

@router.post("/digital-card/{student_id}/renew", tags=["Digital Card"])
def renew_digital_card(student_id: int, db: Session = Depends(get_db)):
    """Renew student digital card"""
    service = StudentService(db)
    student = service.get_student(student_id)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    # Extend card expiry by 1 year
    from datetime import timedelta
    new_expiry = datetime.now() + timedelta(days=365)
    
    update_data = {
        "card_expiry_date": new_expiry,
        "qr_code_data": service.generate_qr_data(student)
    }
    
    service.update_student(student_id, update_data)
    return {"message": "Card renewed successfully", "new_expiry": new_expiry}

# Attendance Endpoints
@router.post("/attendance/", tags=["Attendance"])
def record_attendance(attendance: AttendanceCreate, db: Session = Depends(get_db)):
    """Record student attendance"""
    service = StudentService(db)
    from app.models.student import Attendance
    att = Attendance(**attendance.dict())
    db.add(att)
    db.commit()
    
    # Update student attendance percentage
    student = service.get_student(attendance.student_id)
    if student:
        total = db.query(Attendance).filter(Attendance.student_id == student.id).count()
        present = db.query(Attendance).filter(
            Attendance.student_id == student.id,
            Attendance.status == "present"
        ).count()
        student.attendance_percentage = (present / total * 100) if total > 0 else 0
        db.commit()
    
    return {"message": "Attendance recorded successfully"}

# Grades Endpoints
@router.post("/grades/", tags=["Grades"])
def record_grade(grade: GradeCreate, db: Session = Depends(get_db)):
    """Record student grade"""
    service = StudentService(db)
    from app.models.student import Grade
    grd = Grade(**grade.dict())
    db.add(grd)
    
    # Update student overall grade
    student = service.get_student(grade.student_id)
    if student:
        all_grades = db.query(Grade).filter(Grade.student_id == student.id).all()
        if all_grades:
            student.overall_grade = sum(g.score for g in all_grades) / len(all_grades)
        db.commit()
    
    return {"message": "Grade recorded successfully"}

# Behavior Endpoints
@router.post("/behavior/", tags=["Behavior"])
def record_behavior(behavior: BehaviorCreate, db: Session = Depends(get_db)):
    """Record student behavior incident"""
    from app.models.student import Behavior
    beh = Behavior(**behavior.dict())
    db.add(beh)
    
    # Update student behavior score
    student = db.query(Student).filter(Student.id == behavior.student_id).first()
    if student:
        student.behavior_score = max(0, student.behavior_score + behavior.points)
    db.commit()
    
    return {"message": "Behavior recorded successfully"}

# Principal Dashboard Endpoint
@router.get("/principal/dashboard", response_model=PrincipalDashboard, tags=["Principal Dashboard"])
def get_principal_dashboard(db: Session = Depends(get_db)):
    """Get comprehensive dashboard for principal"""
    service = StudentService(db)
    return service.get_principal_dashboard()

@router.get("/principal/at-risk-students", tags=["Principal Dashboard"])
def get_at_risk_students(db: Session = Depends(get_db)):
    """Get list of at-risk students"""
    service = StudentService(db)
    return service.get_at_risk_students()

@router.get("/principal/attendance-trend", tags=["Principal Dashboard"])
def get_attendance_trend(days: int = 7, db: Session = Depends(get_db)):
    """Get attendance trend data"""
    service = StudentService(db)
    return service.get_attendance_trend(days)

# ML Prediction Endpoints
@router.post("/ml/predict/{student_id}", response_model=MLPredictionResponse, tags=["ML Predictions"])
def predict_student_risk(student_id: int, db: Session = Depends(get_db)):
    """Get ML predictions for student risk"""
    service = StudentService(db)
    prediction = service.predict_student_risk(student_id)
    if not prediction:
        raise HTTPException(status_code=404, detail="Student not found")
    return prediction

@router.post("/ml/train", tags=["ML Predictions"])
def train_ml_model(db: Session = Depends(get_db)):
    """Train ML models with current data"""
    service = StudentService(db)
    result = service.train_ml_model()
    if result:
        return {"message": "ML model trained successfully"}
    return {"message": "Need more data to train ML model"}

# Agentic AI Data Export Endpoints
@router.get("/export/students-json", tags=["Data Export"])
def export_students_json(db: Session = Depends(get_db)):
    """Export all student data as JSON for agentic AI"""
    service = StudentService(db)
    filepath = service.export_student_data_json()
    return {
        "message": "Data exported successfully",
        "file_path": filepath,
        "format": "json",
        "purpose": "Agentic AI training and inference"
    }

@router.get("/ai-context/{student_id}", tags=["Agentic AI"])
def get_student_ai_context(student_id: int, db: Session = Depends(get_db)):
    """Get comprehensive student context for AI agents"""
    service = StudentService(db)
    context = service.get_agentic_ai_context(student_id)
    if not context:
        raise HTTPException(status_code=404, detail="Student not found")
    return {
        "context_type": "agentic_ai_ready",
        "timestamp": datetime.now().isoformat(),
        "data": context
    }

@router.get("/ai-context/batch", tags=["Agentic AI"])
def get_batch_ai_context(
    student_ids: List[int] = Query(...),
    db: Session = Depends(get_db)
):
    """Get AI context for multiple students"""
    service = StudentService(db)
    contexts = []
    for sid in student_ids:
        context = service.get_agentic_ai_context(sid)
        if context:
            contexts.append(context)
    
    return {
        "total_students": len(contexts),
        "export_timestamp": datetime.now().isoformat(),
        "contexts": contexts
    }

# Health Check
@router.get("/health", tags=["System"])
def health_check():
    """System health check endpoint"""
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "version": "1.0.0"
    }