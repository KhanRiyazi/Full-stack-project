from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from app.db.database import Base

class Student(Base):
    __tablename__ = "students"
    
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(String(20), unique=True, index=True)
    first_name = Column(String(100))
    last_name = Column(String(100))
    email = Column(String(200), unique=True)
    phone = Column(String(20))
    grade_level = Column(String(10))
    section = Column(String(10))
    enrollment_date = Column(DateTime, default=datetime.utcnow)
    status = Column(String(20), default="active")  # active, inactive, graduated
    profile_image = Column(String(500), nullable=True)
    
    # Digital Card Info
    card_number = Column(String(50), unique=True)
    card_issued_date = Column(DateTime, default=datetime.utcnow)
    card_expiry_date = Column(DateTime)
    qr_code_data = Column(String(500))
    
    # Performance Metrics
    overall_grade = Column(Float, default=0.0)
    attendance_percentage = Column(Float, default=0.0)
    behavior_score = Column(Integer, default=100)
    
    # Additional Data for ML
    extra_curricular = Column(JSON, nullable=True)
    health_records = Column(JSON, nullable=True)
    
    # Relationships
    attendance_records = relationship("Attendance", back_populates="student")
    grades = relationship("Grade", back_populates="student")
    behaviors = relationship("Behavior", back_populates="student")

class Attendance(Base):
    __tablename__ = "attendance"
    
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"))
    date = Column(DateTime, default=datetime.utcnow)
    status = Column(String(20))  # present, absent, late
    subject = Column(String(100), nullable=True)
    
    student = relationship("Student", back_populates="attendance_records")

class Grade(Base):
    __tablename__ = "grades"
    
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"))
    subject = Column(String(100))
    score = Column(Float)
    exam_type = Column(String(50))  # midterm, final, quiz
    semester = Column(String(20))
    academic_year = Column(String(20))
    date_recorded = Column(DateTime, default=datetime.utcnow)
    
    student = relationship("Student", back_populates="grades")

class Behavior(Base):
    __tablename__ = "behavior"
    
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"))
    incident_type = Column(String(100))
    description = Column(String(500))
    severity = Column(String(20))  # minor, moderate, severe
    date = Column(DateTime, default=datetime.utcnow)
    action_taken = Column(String(200), nullable=True)
    points = Column(Integer, default=0)
    
    student = relationship("Student", back_populates="behaviors")