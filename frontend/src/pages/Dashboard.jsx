import { useState, useEffect } from 'react';
import {
    Users, TrendingUp, AlertTriangle, Award,
    GraduationCap, Target, Brain, Download, RefreshCw
} from 'lucide-react';
import { AttendanceTrendChart, GradeDistributionChart, PerformanceChart } from '../components/dashboard/Charts';
import StatsCard from '../components/dashboard/StatsCard';
import LoadingSpinner from '../components/common/LoadingSpinner';

function Dashboard() {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalStudents: 0,
        activeStudents: 0,
        avgAttendance: 0,
        avgGrade: 0,
        atRiskCount: 0,
        topPerformers: 0,
    });
    const [mlPredictions, setMlPredictions] = useState({
        dropoutRisk: [],
        performanceForecast: [],
        interventionNeeded: 0,
    });
    const [chartData, setChartData] = useState({
        attendanceTrend: [],
        gradeDistribution: {},
        performance: [],
    });

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        setLoading(true);
        try {
            // In production, replace with actual API calls
            // const response = await fetch('/api/v1/dashboard/stats');
            // const data = await response.json();

            // Mock data for development
            setTimeout(() => {
                setStats({
                    totalStudents: 1250,
                    activeStudents: 1180,
                    avgAttendance: 87.5,
                    avgGrade: 78.3,
                    atRiskCount: 45,
                    topPerformers: 128,
                });

                setMlPredictions({
                    dropoutRisk: [
                        { grade: 'Grade 9', risk: 12 },
                        { grade: 'Grade 10', risk: 18 },
                        { grade: 'Grade 11', risk: 22 },
                        { grade: 'Grade 12', risk: 15 },
                    ],
                    performanceForecast: [
                        { month: 'Jan', predicted: 76, actual: 74 },
                        { month: 'Feb', predicted: 78, actual: 77 },
                        { month: 'Mar', predicted: 80, actual: 79 },
                        { month: 'Apr', predicted: 82, actual: 81 },
                        { month: 'May', predicted: 84, actual: null },
                        { month: 'Jun', predicted: 85, actual: null },
                    ],
                    interventionNeeded: 67,
                });

                setChartData({
                    attendanceTrend: [
                        { date: 'Week 1', percentage: 89 },
                        { date: 'Week 2', percentage: 87 },
                        { date: 'Week 3', percentage: 91 },
                        { date: 'Week 4', percentage: 85 },
                        { date: 'Week 5', percentage: 88 },
                        { date: 'Week 6', percentage: 90 },
                    ],
                    gradeDistribution: { 'A': 45, 'B': 120, 'C': 200, 'D': 80, 'F': 25 },
                    performance: [
                        { name: 'Grade 9', grade: 82, attendance: 90 },
                        { name: 'Grade 10', grade: 78, attendance: 87 },
                        { name: 'Grade 11', grade: 75, attendance: 85 },
                        { name: 'Grade 12', grade: 80, attendance: 88 },
                    ],
                });
                setLoading(false);
            }, 1000);
        } catch (error) {
            console.error('Failed to fetch dashboard data:', error);
            setLoading(false);
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Principal Dashboard</h1>
                    <p className="text-gray-500 mt-1">Real-time overview of student performance and ML predictions</p>
                </div>
                <button
                    onClick={fetchDashboardData}
                    className="flex items-center px-4 py-2 bg-white border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-all shadow-sm"
                >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Refresh Data
                </button>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatsCard
                    title="Total Students"
                    value={stats.totalStudents.toLocaleString()}
                    icon={<Users className="w-6 h-6" />}
                    color="blue"
                    change="+3.2%"
                />
                <StatsCard
                    title="Avg Attendance"
                    value={`${stats.avgAttendance}%`}
                    icon={<TrendingUp className="w-6 h-6" />}
                    color="green"
                    change="+1.5%"
                />
                <StatsCard
                    title="Avg Grade"
                    value={`${stats.avgGrade}%`}
                    icon={<Award className="w-6 h-6" />}
                    color="purple"
                    change="+2.1%"
                />
                <StatsCard
                    title="At-Risk Students"
                    value={stats.atRiskCount}
                    icon={<AlertTriangle className="w-6 h-6" />}
                    color="red"
                    change="-5.3%"
                />
            </div>

            {/* ML Predictions Section */}
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white">
                <div className="flex items-center mb-4">
                    <Brain className="w-8 h-8 mr-3" />
                    <div>
                        <h2 className="text-xl font-bold">ML Prediction Engine</h2>
                        <p className="text-sm opacity-80">AI-powered insights for proactive intervention</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                        <div className="flex items-center space-x-2">
                            <Target className="w-5 h-5" />
                            <span className="text-sm opacity-80">Intervention Needed</span>
                        </div>
                        <p className="text-3xl font-bold mt-2">{mlPredictions.interventionNeeded}</p>
                        <p className="text-xs opacity-70 mt-1">Students require attention</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                        <div className="flex items-center space-x-2">
                            <AlertTriangle className="w-5 h-5" />
                            <span className="text-sm opacity-80">Highest Dropout Risk</span>
                        </div>
                        <p className="text-3xl font-bold mt-2">
                            {Math.max(...mlPredictions.dropoutRisk.map(d => d.risk))}%
                        </p>
                        <p className="text-xs opacity-70 mt-1">Grade {mlPredictions.dropoutRisk.reduce((a, b) => a.risk > b.risk ? a : b).grade}</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                        <div className="flex items-center space-x-2">
                            <TrendingUp className="w-5 h-5" />
                            <span className="text-sm opacity-80">Performance Forecast</span>
                        </div>
                        <p className="text-3xl font-bold mt-2">
                            {mlPredictions.performanceForecast[mlPredictions.performanceForecast.length - 1].predicted}%
                        </p>
                        <p className="text-xs opacity-70 mt-1">Next month prediction</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                        <div className="flex items-center space-x-2">
                            <GraduationCap className="w-5 h-5" />
                            <span className="text-sm opacity-80">Top Performers</span>
                        </div>
                        <p className="text-3xl font-bold mt-2">{stats.topPerformers}</p>
                        <p className="text-xs opacity-70 mt-1">Grade A students</p>
                    </div>
                </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <AttendanceTrendChart data={chartData.attendanceTrend} />
                <GradeDistributionChart data={chartData.gradeDistribution} />
            </div>
            <PerformanceChart data={chartData.performance} />

            {/* Dropout Risk Alert */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
                <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <AlertTriangle className="w-6 h-6 text-amber-600" />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-lg font-semibold text-amber-900">ML Alert: Dropout Risk Detected</h3>
                        <p className="text-amber-700 mt-1">
                            {mlPredictions.dropoutRisk.reduce((a, b) => a.risk > b.risk ? a : b).grade} shows the highest dropout risk at {
                                Math.max(...mlPredictions.dropoutRisk.map(d => d.risk))
                            }%.
                            ML model recommends immediate intervention for {mlPredictions.interventionNeeded} students.
                        </p>
                        <div className="flex space-x-3 mt-4">
                            <button className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-all text-sm">
                                View At-Risk Students
                            </button>
                            <button className="px-4 py-2 bg-white border border-amber-300 rounded-lg text-amber-700 hover:bg-amber-50 transition-all text-sm flex items-center">
                                <Download className="w-4 h-4 mr-2" />
                                Export Report
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;