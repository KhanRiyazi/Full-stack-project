import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Plus, Search, Filter, ChevronRight, User,
    GraduationCap, Calendar, CreditCard, Mail,
    Phone, MoreVertical, QrCode
} from 'lucide-react';
import LoadingSpinner from '../components/common/LoadingSpinner';

function Students() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterGrade, setFilterGrade] = useState('all');

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        setLoading(true);
        try {
            // Replace with actual API call
            // const response = await fetch('/api/v1/students/');
            // const data = await response.json();

            // Mock data
            setTimeout(() => {
                setStudents([
                    { id: 1, student_id: 'STU001', full_name: 'John Smith', email: 'john@school.edu', grade_level: 'Grade 10', status: 'active', attendance_percentage: 92, overall_grade: 85 },
                    { id: 2, student_id: 'STU002', full_name: 'Jane Doe', email: 'jane@school.edu', grade_level: 'Grade 11', status: 'active', attendance_percentage: 88, overall_grade: 91 },
                    { id: 3, student_id: 'STU003', full_name: 'Mike Johnson', email: 'mike@school.edu', grade_level: 'Grade 9', status: 'active', attendance_percentage: 75, overall_grade: 68 },
                    { id: 4, student_id: 'STU004', full_name: 'Sarah Wilson', email: 'sarah@school.edu', grade_level: 'Grade 12', status: 'active', attendance_percentage: 95, overall_grade: 94 },
                    { id: 5, student_id: 'STU005', full_name: 'Tom Brown', email: 'tom@school.edu', grade_level: 'Grade 10', status: 'inactive', attendance_percentage: 45, overall_grade: 55 },
                ]);
                setLoading(false);
            }, 800);
        } catch (error) {
            console.error('Failed to fetch students:', error);
            setLoading(false);
        }
    };

    const filteredStudents = students.filter(student => {
        const matchesSearch = student.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.student_id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesGrade = filterGrade === 'all' || student.grade_level === filterGrade;
        return matchesSearch && matchesGrade;
    });

    const grades = ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];

    if (loading) return <LoadingSpinner />;

    return (
        <div className="p-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Students</h1>
                    <p className="text-gray-500 mt-1">Manage students and their digital cards</p>
                </div>
                <Link
                    to="/students/new"
                    className="flex items-center px-4 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-sm"
                >
                    <Plus className="w-5 h-5 mr-2" />
                    Add Student
                </Link>
            </div>

            {/* Search and Filter */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by name or student ID..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                        />
                    </div>
                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <select
                            value={filterGrade}
                            onChange={(e) => setFilterGrade(e.target.value)}
                            className="pl-10 pr-8 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none bg-white"
                        >
                            <option value="all">All Grades</option>
                            {grades.map(grade => (
                                <option key={grade} value={grade}>{grade}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Students Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredStudents.map(student => (
                    <div key={student.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all group">
                        <div className="p-5">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center space-x-3">
                                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                                        {student.full_name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">{student.full_name}</h3>
                                        <p className="text-sm text-gray-500">{student.student_id}</p>
                                    </div>
                                </div>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${student.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                    }`}>
                                    {student.status}
                                </span>
                            </div>

                            <div className="space-y-2 mb-4">
                                <div className="flex items-center text-sm text-gray-600">
                                    <GraduationCap className="w-4 h-4 mr-2 text-gray-400" />
                                    {student.grade_level}
                                </div>
                                <div className="flex items-center text-sm text-gray-600">
                                    <Mail className="w-4 h-4 mr-2 text-gray-400" />
                                    {student.email}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                                <div className="bg-blue-50 rounded-lg p-2 text-center">
                                    <p className="text-xs text-gray-500">Attendance</p>
                                    <p className={`font-bold ${student.attendance_percentage >= 75 ? 'text-green-600' : 'text-red-600'}`}>
                                        {student.attendance_percentage}%
                                    </p>
                                </div>
                                <div className="bg-purple-50 rounded-lg p-2 text-center">
                                    <p className="text-xs text-gray-500">Grade</p>
                                    <p className={`font-bold ${student.overall_grade >= 60 ? 'text-blue-600' : 'text-red-600'}`}>
                                        {student.overall_grade}%
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-gray-100 p-3 bg-gray-50 flex space-x-2">
                            <Link
                                to={`/students/${student.id}`}
                                className="flex-1 text-center py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-white rounded-lg transition-all"
                            >
                                View Profile
                            </Link>
                            <Link
                                to={`/students/${student.id}/card`}
                                className="flex-1 text-center py-2 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all flex items-center justify-center"
                            >
                                <QrCode className="w-4 h-4 mr-1" />
                                Digital Card
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            {filteredStudents.length === 0 && (
                <div className="text-center py-12">
                    <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">No students found</h3>
                    <p className="text-gray-500 mt-1">Try adjusting your search or filter criteria</p>
                </div>
            )}
        </div>
    );
}

export default Students;