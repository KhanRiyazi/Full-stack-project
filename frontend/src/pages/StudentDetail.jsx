import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
    ArrowLeft, User, GraduationCap, Calendar, CreditCard,
    TrendingUp, Brain, AlertTriangle, Download, Share2,
    Mail, Phone, MapPin, Award, Activity, ChevronRight
} from 'lucide-react';
import DigitalCard from '../components/students/DigitalCard';
import LoadingSpinner from '../components/common/LoadingSpinner';

function StudentDetail() {
    const { id } = useParams();
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('profile');
    const [mlPrediction, setMlPrediction] = useState(null);

    useEffect(() => {
        fetchStudentData();
    }, [id]);

    const fetchStudentData = async () => {
        setLoading(true);
        try {
            // Replace with actual API calls
            // const response = await fetch(`/api/v1/students/${id}`);
            // const mlResponse = await fetch(`/api/v1/ml/predict/${id}`);

            setTimeout(() => {
                setStudent({
                    id: parseInt(id),
                    student_id: 'STU001',
                    full_name: 'John Smith',
                    first_name: 'John',
                    last_name: 'Smith',
                    email: 'john.smith@school.edu',
                    phone: '+1 (555) 123-4567',
                    grade_level: 'Grade 10',
                    section: 'A',
                    department: 'Science',
                    status: 'active',
                    attendance_percentage: 92,
                    overall_grade: 85,
                    behavior_score: 95,
                    card_number: 'CARD-2024-001',
                    card_issue_date: '2024-01-15',
                    card_expiry_date: '2025-01-15',
                    enrollment_date: '2023-09-01',
                    address: '123 School Street, Education City',
                    qr_code_data: JSON.stringify({ student_id: 'STU001', name: 'John Smith', card_number: 'CARD-2024-001' }),
                });

                setMlPrediction({
                    dropout_risk: 0.12,
                    performance_prediction: 88,
                    risk_factors: [],
                    recommendations: ['Continue good attendance', 'Consider advanced placement'],
                    confidence_score: 0.89,
                });
                setLoading(false);
            }, 800);
        } catch (error) {
            console.error('Failed to fetch student data:', error);
            setLoading(false);
        }
    };

    if (loading) return <LoadingSpinner />;
    if (!student) return <div className="p-6 text-center text-gray-500">Student not found</div>;

    const tabs = [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'card', label: 'Digital Card', icon: CreditCard },
        { id: 'ml', label: 'ML Predictions', icon: Brain },
    ];

    return (
        <div className="p-6">
            {/* Back Button */}
            <Link to="/students" className="flex items-center text-gray-600 hover:text-blue-600 mb-6 transition-all">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Students
            </Link>

            {/* Student Header */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                        {student.full_name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                        <h1 className="text-2xl font-bold text-gray-900">{student.full_name}</h1>
                        <p className="text-gray-500">{student.student_id} | {student.grade_level} - Section {student.section}</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${student.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                }`}>{student.status}</span>
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">{student.department}</span>
                        </div>
                    </div>
                    <div className="flex space-x-2">
                        <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-all text-sm flex items-center">
                            <Download className="w-4 h-4 mr-2" />
                            Export
                        </button>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all text-sm flex items-center">
                            <Share2 className="w-4 h-4 mr-2" />
                            Share Card
                        </button>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex space-x-1 bg-white rounded-xl shadow-sm border border-gray-100 p-1 mb-6">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex-1 flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id
                                ? 'bg-blue-600 text-white shadow-sm'
                                : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                            }`}
                    >
                        <tab.icon className="w-4 h-4 mr-2" />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'profile' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Quick Stats */}
                    <div className="lg:col-span-1 space-y-4">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h3 className="font-semibold text-gray-900 mb-4">Quick Stats</h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center text-gray-600">
                                        <TrendingUp className="w-5 h-5 mr-3 text-green-500" />
                                        Attendance
                                    </div>
                                    <span className={`font-bold ${student.attendance_percentage >= 75 ? 'text-green-600' : 'text-red-600'}`}>
                                        {student.attendance_percentage}%
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center text-gray-600">
                                        <Award className="w-5 h-5 mr-3 text-blue-500" />
                                        Grade
                                    </div>
                                    <span className={`font-bold ${student.overall_grade >= 60 ? 'text-blue-600' : 'text-red-600'}`}>
                                        {student.overall_grade}%
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center text-gray-600">
                                        <Activity className="w-5 h-5 mr-3 text-purple-500" />
                                        Behavior
                                    </div>
                                    <span className="font-bold text-purple-600">{student.behavior_score}/100</span>
                                </div>
                            </div>
                        </div>

                        {/* Contact Info */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h3 className="font-semibold text-gray-900 mb-4">Contact</h3>
                            <div className="space-y-3">
                                <div className="flex items-center text-gray-600">
                                    <Mail className="w-4 h-4 mr-3" />
                                    {student.email}
                                </div>
                                <div className="flex items-center text-gray-600">
                                    <Phone className="w-4 h-4 mr-3" />
                                    {student.phone}
                                </div>
                                <div className="flex items-center text-gray-600">
                                    <MapPin className="w-4 h-4 mr-3" />
                                    {student.address || 'No address on file'}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-4">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h3 className="font-semibold text-gray-900 mb-4">Academic Progress</h3>
                            {/* Progress bars or charts can go here */}
                            <div className="space-y-4">
                                <div>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-sm text-gray-600">Overall Grade</span>
                                        <span className="text-sm font-medium text-blue-600">{student.overall_grade}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                                        <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${student.overall_grade}%` }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-sm text-gray-600">Attendance</span>
                                        <span className="text-sm font-medium text-green-600">{student.attendance_percentage}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                                        <div className="bg-green-600 h-2.5 rounded-full" style={{ width: `${student.attendance_percentage}%` }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-sm text-gray-600">Behavior Score</span>
                                        <span className="text-sm font-medium text-purple-600">{student.behavior_score}/100</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                                        <div className="bg-purple-600 h-2.5 rounded-full" style={{ width: `${student.behavior_score}%` }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Card Info */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h3 className="font-semibold text-gray-900 mb-4">Digital Card Information</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-500">Card Number</p>
                                    <p className="font-medium font-mono">{student.card_number}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Issue Date</p>
                                    <p className="font-medium">{student.card_issue_date}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Expiry Date</p>
                                    <p className="font-medium">{student.card_expiry_date}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Status</p>
                                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Valid</span>
                                </div>
                            </div>
                            <Link
                                to={`/students/${student.id}/card`}
                                className="mt-4 inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                            >
                                View Digital Card <ChevronRight className="w-4 h-4 ml-1" />
                            </Link>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'card' && (
                <div className="flex justify-center">
                    <DigitalCard student={student} />
                </div>
            )}

            {activeTab === 'ml' && mlPrediction && (
                <div className="max-w-2xl mx-auto space-y-6">
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white">
                        <div className="flex items-center mb-4">
                            <Brain className="w-8 h-8 mr-3" />
                            <div>
                                <h2 className="text-xl font-bold">ML Predictions for {student.full_name}</h2>
                                <p className="text-sm opacity-80">AI-powered insights</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-4">
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                                <p className="text-sm opacity-80">Dropout Risk</p>
                                <p className={`text-3xl font-bold mt-1 ${mlPrediction.dropout_risk > 0.5 ? 'text-red-300' : 'text-green-300'}`}>
                                    {(mlPrediction.dropout_risk * 100).toFixed(0)}%
                                </p>
                                <p className="text-xs opacity-70 mt-1">
                                    {mlPrediction.dropout_risk > 0.5 ? 'High Risk' : 'Low Risk'}
                                </p>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                                <p className="text-sm opacity-80">Performance Forecast</p>
                                <p className="text-3xl font-bold mt-1">{mlPrediction.performance_prediction}%</p>
                                <p className="text-xs opacity-70 mt-1">Predicted next exam</p>
                            </div>
                        </div>
                    </div>

                    {mlPrediction.risk_factors.length > 0 && (
                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
                            <div className="flex items-center mb-3">
                                <AlertTriangle className="w-5 h-5 text-amber-600 mr-2" />
                                <h3 className="font-semibold text-amber-900">Risk Factors</h3>
                            </div>
                            <ul className="space-y-2">
                                {mlPrediction.risk_factors.map((factor, i) => (
                                    <li key={i} className="flex items-center text-amber-700">
                                        <span className="w-2 h-2 bg-amber-500 rounded-full mr-3"></span>
                                        {factor}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {mlPrediction.recommendations.length > 0 && (
                        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                            <div className="flex items-center mb-3">
                                <Award className="w-5 h-5 text-green-600 mr-2" />
                                <h3 className="font-semibold text-green-900">Recommendations</h3>
                            </div>
                            <ul className="space-y-2">
                                {mlPrediction.recommendations.map((rec, i) => (
                                    <li key={i} className="flex items-center text-green-700">
                                        <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                                        {rec}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
                        <p className="text-sm text-gray-500">
                            Model Confidence Score: <span className="font-bold text-blue-600">{mlPrediction.confidence_score * 100}%</span>
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}

export default StudentDetail;