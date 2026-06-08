import json
import pandas as pd
import numpy as np
from typing import List, Dict, Any, Optional
from datetime import datetime, timedelta
from sqlalchemy.orm import Session
from sqlalchemy import func, and_
import joblib
import os

from app.models.student import Student, Attendance, Grade, Behavior
from app.core.config import settings

class StudentService:
    def __init__(self, db: Session):
        self.db = db
    
    # Student CRUD Operations
    def create_student(self, student_data: dict) -> Student:
        student = Student(**student_data)
        student.qr_code_data = self.generate_qr_data(student)
        self.db.add(student)
        self.db.commit()
        self.db.refresh(student)
        return student
    
    def get_student(self, student_id: int) -> Optional[Student]:
        return self.db.query(Student).filter(Student.id == student_id).first()
    
    def get_all_students(self, skip: int = 0, limit: int = 100) -> List[Student]:
        return self.db.query(Student).offset(skip).limit(limit).all()
    
    def update_student(self, student_id: int, update_data: dict) -> Optional[Student]:
        student = self.get_student(student_id)
        if student:
            for key, value in update_data.items():
                setattr(student, key, value)
            self.db.commit()
            self.db.refresh(student)
        return student
    
    def delete_student(self, student_id: int) -> bool:
        student = self.get_student(student_id)
        if student:
            self.db.delete(student)
            self.db.commit()
            return True
        return False
    
    # Digital Card Generation
    def generate_qr_data(self, student: Student) -> str:
        """Generate QR code data for digital card"""
        qr_data = {
            "student_id": student.student_id,
            "name": f"{student.first_name} {student.last_name}",
            "card_number": student.card_number,
            "grade": student.grade_level,
            "section": student.section
        }
        return json.dumps(qr_data)
    
    def get_digital_card(self, student_id: int) -> Optional[Dict]:
        """Get student digital card information"""
        student = self.get_student(student_id)
        if not student:
            return None
        
        return {
            "student_id": student.student_id,
            "full_name": f"{student.first_name} {student.last_name}",
            "grade_level": student.grade_level,
            "section": student.section,
            "card_number": student.card_number,
            "card_expiry_date": student.card_expiry_date.isoformat(),
            "qr_code_data": student.qr_code_data,
            "profile_image": student.profile_image
        }
    
    # Principal Dashboard Methods
    def get_principal_dashboard(self) -> Dict:
        """Generate comprehensive dashboard for principal"""
        
        # Total students
        total_students = self.db.query(Student).count()
        active_students = self.db.query(Student).filter(Student.status == "active").count()
        
        # Average attendance
        avg_attendance = self.db.query(func.avg(Student.attendance_percentage)).scalar() or 0
        
        # Average grade
        avg_grade = self.db.query(func.avg(Student.overall_grade)).scalar() or 0
        
        # Behavior incidents
        behavior_incidents = self.db.query(Behavior).filter(
            Behavior.date >= datetime.now() - timedelta(days=30)
        ).count()
        
        # Grade distribution
        grade_distribution = self.get_grade_distribution()
        
        # Attendance trend (last 7 days)
        attendance_trend = self.get_attendance_trend()
        
        # Top performers
        top_performers = self.get_top_performers()
        
        # At-risk students
        at_risk_students = self.get_at_risk_students()
        
        return {
            "total_students": total_students,
            "active_students": active_students,
            "average_attendance": round(avg_attendance, 2),
            "average_grade": round(avg_grade, 2),
            "behavior_incidents": behavior_incidents,
            "grade_distribution": grade_distribution,
            "attendance_trend": attendance_trend,
            "top_performers": top_performers,
            "at_risk_students": at_risk_students
        }
    
    def get_grade_distribution(self) -> Dict[str, int]:
        """Calculate grade distribution across students"""
        grades = self.db.query(Student.overall_grade).all()
        distribution = {"A": 0, "B": 0, "C": 0, "D": 0, "F": 0}
        
        for (grade,) in grades:
            if grade >= 90:
                distribution["A"] += 1
            elif grade >= 80:
                distribution["B"] += 1
            elif grade >= 70:
                distribution["C"] += 1
            elif grade >= 60:
                distribution["D"] += 1
            else:
                distribution["F"] += 1
        
        return distribution
    
    def get_attendance_trend(self, days: int = 7) -> List[Dict]:
        """Get attendance trend for last N days"""
        trend = []
        for i in range(days):
            date = datetime.now() - timedelta(days=i)
            total = self.db.query(Attendance).filter(
                func.date(Attendance.date) == date.date()
            ).count()
            
            present = self.db.query(Attendance).filter(
                func.date(Attendance.date) == date.date(),
                Attendance.status == "present"
            ).count()
            
            trend.append({
                "date": date.date().isoformat(),
                "total": total,
                "present": present,
                "percentage": (present / total * 100) if total > 0 else 0
            })
        
        return trend[::-1]  # Reverse to show oldest first
    
    def get_top_performers(self, limit: int = 10) -> List[Dict]:
        """Get top performing students"""
        students = self.db.query(Student).order_by(
            Student.overall_grade.desc()
        ).limit(limit).all()
        
        return [{
            "id": s.id,
            "name": f"{s.first_name} {s.last_name}",
            "grade": s.overall_grade,
            "attendance": s.attendance_percentage
        } for s in students]
    
    def get_at_risk_students(self) -> List[Dict]:
        """Identify at-risk students based on multiple factors"""
        thirty_days_ago = datetime.now() - timedelta(days=30)
        
        # Students with low attendance or grades
        at_risk = self.db.query(Student).filter(
            (Student.attendance_percentage < 75) | 
            (Student.overall_grade < 60) |
            (Student.behavior_score < 70)
        ).all()
        
        risk_students = []
        for student in at_risk:
            # Calculate risk factors
            risk_factors = []
            if student.attendance_percentage < 75:
                risk_factors.append("Low attendance")
            if student.overall_grade < 60:
                risk_factors.append("Poor academic performance")
            if student.behavior_score < 70:
                risk_factors.append("Behavioral issues")
            
            risk_students.append({
                "id": student.id,
                "name": f"{student.first_name} {student.last_name}",
                "grade": student.overall_grade,
                "attendance": student.attendance_percentage,
                "behavior_score": student.behavior_score,
                "risk_factors": risk_factors
            })
        
        return risk_students
    
    # ML Prediction Service
    def train_ml_model(self):
        """Train ML model for student performance prediction"""
        try:
            # Fetch all student data for training
            students = self.db.query(Student).all()
            
            if len(students) < 10:  # Need minimum data for training
                return None
            
            # Prepare features
            X = []
            y_dropout = []
            y_performance = []
            
            for student in students:
                features = [
                    student.attendance_percentage,
                    student.behavior_score,
                    student.overall_grade,
                    len(student.grades),
                    len(student.behaviors)
                ]
                X.append(features)
                
                # Labels
                y_dropout.append(1 if student.attendance_percentage < 60 else 0)
                y_performance.append(student.overall_grade)
            
            X = np.array(X)
            
            if len(X) == 0:
                return None
            
            # Simple model training (you can replace with more sophisticated models)
            from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
            
            # Dropout risk model
            dropout_model = RandomForestClassifier(n_estimators=100, random_state=42)
            dropout_model.fit(X, y_dropout)
            
            # Performance prediction model
            performance_model = RandomForestRegressor(n_estimators=100, random_state=42)
            performance_model.fit(X, y_performance)
            
            # Save models
            joblib.dump(dropout_model, os.path.join(settings.ML_MODEL_PATH, 'dropout_model.joblib'))
            joblib.dump(performance_model, os.path.join(settings.ML_MODEL_PATH, 'performance_model.joblib'))
            
            return True
        except Exception as e:
            print(f"Error training ML model: {e}")
            return None
    
    def predict_student_risk(self, student_id: int) -> Dict:
        """Predict student dropout risk and performance"""
        student = self.get_student(student_id)
        if not student:
            return None
        
        try:
            # Try to load models
            dropout_model = joblib.load(os.path.join(settings.ML_MODEL_PATH, 'dropout_model.joblib'))
            performance_model = joblib.load(os.path.join(settings.ML_MODEL_PATH, 'performance_model.joblib'))
        except:
            # Train model if not exists
            self.train_ml_model()
            try:
                dropout_model = joblib.load(os.path.join(settings.ML_MODEL_PATH, 'dropout_model.joblib'))
                performance_model = joblib.load(os.path.join(settings.ML_MODEL_PATH, 'performance_model.joblib'))
            except:
                return {
                    "error": "ML models not available. Need more training data."
                }
        
        # Prepare features
        features = np.array([[
            student.attendance_percentage,
            student.behavior_score,
            student.overall_grade,
            len(student.grades),
            len(student.behaviors)
        ]])
        
        # Make predictions
        dropout_risk = float(dropout_model.predict_proba(features)[0][1])
        performance_pred = float(performance_model.predict(features)[0])
        
        # Identify risk factors
        risk_factors = []
        if student.attendance_percentage < 75:
            risk_factors.append("Low attendance rate")
        if student.overall_grade < 65:
            risk_factors.append("Below average academic performance")
        if student.behavior_score < 70:
            risk_factors.append("Behavioral concerns")
        if len(student.behaviors) > 3:
            risk_factors.append("Multiple behavioral incidents")
        
        # Generate recommendations
        recommendations = []
        if dropout_risk > 0.5:
            recommendations.append("Schedule parent-teacher conference")
            recommendations.append("Implement intervention program")
        if student.attendance_percentage < 75:
            recommendations.append("Monitor attendance daily")
            recommendations.append("Contact parents regarding attendance")
        if student.overall_grade < 65:
            recommendations.append("Assign peer tutor")
            recommendations.append("Extra credit assignments")
        
        return {
            "student_id": student_id,
            "dropout_risk": round(dropout_risk, 2),
            "performance_prediction": round(performance_pred, 2),
            "risk_factors": risk_factors,
            "recommendations": recommendations,
            "confidence_score": 0.85  # This should be calculated based on model metrics
        }
    
    # Data Export for Agentic AI
    def export_student_data_json(self) -> str:
        """Export all student data as JSON for agentic AI consumption"""
        students = self.db.query(Student).all()
        
        export_data = []
        for student in students:
            student_data = {
                "student_id": student.student_id,
                "personal_info": {
                    "name": f"{student.first_name} {student.last_name}",
                    "email": student.email,
                    "phone": student.phone,
                    "grade_level": student.grade_level,
                    "section": student.section
                },
                "academic_performance": {
                    "overall_grade": student.overall_grade,
                    "attendance_percentage": student.attendance_percentage,
                    "behavior_score": student.behavior_score,
                    "grades": [
                        {
                            "subject": g.subject,
                            "score": g.score,
                            "exam_type": g.exam_type,
                            "semester": g.semester
                        } for g in student.grades
                    ]
                },
                "attendance": [
                    {
                        "date": a.date.isoformat(),
                        "status": a.status,
                        "subject": a.subject
                    } for a in student.attendance_records[-10:]  # Last 10 records
                ],
                "behavior_records": [
                    {
                        "type": b.incident_type,
                        "severity": b.severity,
                        "points": b.points,
                        "date": b.date.isoformat()
                    } for b in student.behaviors[-5:]  # Last 5 records
                ],
                "digital_card": {
                    "card_number": student.card_number,
                    "expiry_date": student.card_expiry_date.isoformat(),
                    "qr_data": student.qr_code_data
                },
                "metadata": {
                    "enrollment_date": student.enrollment_date.isoformat(),
                    "status": student.status,
                    "last_updated": datetime.now().isoformat()
                }
            }
            export_data.append(student_data)
        
        # Save to file
        filename = f"student_data_export_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
        filepath = os.path.join(settings.DATA_EXPORT_PATH, filename)
        
        with open(filepath, 'w') as f:
            json.dump({
                "export_date": datetime.now().isoformat(),
                "total_students": len(export_data),
                "data": export_data
            }, f, indent=2)
        
        return filepath
    
    def get_agentic_ai_context(self, student_id: int) -> Dict:
        """Prepare context data for agentic AI systems"""
        student = self.get_student(student_id)
        if not student:
            return None
        
        # Comprehensive context for AI agents
        context = {
            "student_profile": {
                "id": student.student_id,
                "name": f"{student.first_name} {student.last_name}",
                "current_grade": student.grade_level,
                "section": student.section,
                "enrollment_status": student.status
            },
            "academic_metrics": {
                "current_gpa": student.overall_grade,
                "attendance_rate": student.attendance_percentage,
                "behavior_score": student.behavior_score
            },
            "historical_data": {
                "grades": [
                    {"subject": g.subject, "score": g.score, "date": g.date_recorded.isoformat()}
                    for g in student.grades[-20:]
                ],
                "attendance_pattern": self.analyze_attendance_pattern(student.id),
                "behavior_trend": self.analyze_behavior_trend(student.id)
            },
            "ai_recommendations": self.predict_student_risk(student.id),
            "intervention_history": self.get_intervention_history(student.id),
            "peer_comparison": self.get_peer_comparison(student.id)
        }
        
        return context
    
    def analyze_attendance_pattern(self, student_id: int) -> Dict:
        """Analyze student attendance patterns"""
        attendances = self.db.query(Attendance).filter(
            Attendance.student_id == student_id
        ).order_by(Attendance.date.desc()).limit(30).all()
        
        present = sum(1 for a in attendances if a.status == "present")
        absent = sum(1 for a in attendances if a.status == "absent")
        late = sum(1 for a in attendances if a.status == "late")
        
        return {
            "total_days": len(attendances),
            "present": present,
            "absent": absent,
            "late": late,
            "attendance_rate": (present / len(attendances) * 100) if attendances else 0
        }
    
    def analyze_behavior_trend(self, student_id: int) -> Dict:
        """Analyze behavior trends"""
        behaviors = self.db.query(Behavior).filter(
            Behavior.student_id == student_id
        ).order_by(Behavior.date.desc()).limit(20).all()
        
        minor = sum(1 for b in behaviors if b.severity == "minor")
        moderate = sum(1 for b in behaviors if b.severity == "moderate")
        severe = sum(1 for b in behaviors if b.severity == "severe")
        
        return {
            "total_incidents": len(behaviors),
            "by_severity": {
                "minor": minor,
                "moderate": moderate,
                "severe": severe
            },
            "total_points": sum(b.points for b in behaviors)
        }
    
    def get_intervention_history(self, student_id: int) -> List[Dict]:
        """Get intervention and support history"""
        behaviors = self.db.query(Behavior).filter(
            Behavior.student_id == student_id,
            Behavior.action_taken.isnot(None)
        ).order_by(Behavior.date.desc()).limit(10).all()
        
        return [{
            "date": b.date.isoformat(),
            "incident": b.incident_type,
            "action_taken": b.action_taken,
            "severity": b.severity
        } for b in behaviors]
    
    def get_peer_comparison(self, student_id: int) -> Dict:
        """Compare student with peers"""
        student = self.get_student(student_id)
        if not student:
            return None
        
        # Get average metrics for same grade level
        peer_avg = self.db.query(
            func.avg(Student.overall_grade),
            func.avg(Student.attendance_percentage),
            func.avg(Student.behavior_score)
        ).filter(
            Student.grade_level == student.grade_level,
            Student.id != student_id
        ).first()
        
        return {
            "grade_level": student.grade_level,
            "peer_average_grade": round(float(peer_avg[0] or 0), 2),
            "peer_average_attendance": round(float(peer_avg[1] or 0), 2),
            "peer_average_behavior": round(float(peer_avg[2] or 0), 2),
            "student_grade": student.overall_grade,
            "student_attendance": student.attendance_percentage,
            "student_behavior": student.behavior_score,
            "percentile_rank": self.calculate_percentile_rank(student)
        }
    
    def calculate_percentile_rank(self, student: Student) -> float:
        """Calculate student's percentile rank"""
        better_count = self.db.query(Student).filter(
            Student.grade_level == student.grade_level,
            Student.overall_grade > student.overall_grade
        ).count()
        
        total_peers = self.db.query(Student).filter(
            Student.grade_level == student.grade_level
        ).count()
        
        if total_peers <= 1:
            return 100.0
        
        return round((1 - better_count / (total_peers - 1)) * 100, 2)