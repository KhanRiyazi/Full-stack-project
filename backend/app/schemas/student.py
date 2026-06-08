from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List, Dict
from datetime import datetime
from enum import Enum

class StudentStatus(str, Enum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    GRADUATED = "graduated"

# Student Schemas
class StudentBase(BaseModel):
    student_id: str
    first_name: str
    last_name: str
    email: EmailStr
    phone: str
    grade_level: str
    section: str
    status: StudentStatus = StudentStatus.ACTIVE

class StudentCreate(StudentBase):
    card_number: str
    card_expiry_date: datetime

class StudentResponse(StudentBase):
    id: int
    card_number: str
    card_issued_date: datetime
    card_expiry_date: datetime
    qr_code_data: str
    overall_grade: float
    attendance_percentage: float
    behavior_score: int
    
    class Config:
        from_attributes = True

# Digital Card Schema
class DigitalCardResponse(BaseModel):
    student_id: str
    full_name: str
    grade_level: str
    section: str
    card_number: str
    card_expiry_date: datetime
    qr_code_data: str
    profile_image: Optional[str] = None

# Attendance Schemas
class AttendanceCreate(BaseModel):
    student_id: int
    date: datetime
    status: str
    subject: Optional[str] = None

# Grade Schemas
class GradeCreate(BaseModel):
    student_id: int
    subject: str
    score: float
    exam_type: str
    semester: str
    academic_year: str

# Behavior Schemas
class BehaviorCreate(BaseModel):
    student_id: int
    incident_type: str
    description: str
    severity: str
    points: int = 0
    action_taken: Optional[str] = None

# Principal Dashboard Schema
class PrincipalDashboard(BaseModel):
    total_students: int
    active_students: int
    average_attendance: float
    average_grade: float
    behavior_incidents: int
    grade_distribution: Dict[str, int]
    attendance_trend: List[Dict]
    top_performers: List[Dict]
    at_risk_students: List[Dict]

# ML Prediction Schemas
class MLPredictionRequest(BaseModel):
    student_id: int
    features: Optional[Dict] = None

class MLPredictionResponse(BaseModel):
    student_id: int
    dropout_risk: float
    performance_prediction: float
    risk_factors: List[str]
    recommendations: List[str]
    confidence_score: float