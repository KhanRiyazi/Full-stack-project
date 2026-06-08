import { useState } from 'react';
import { Brain, Download, RefreshCw, Database, Sparkles, ArrowRight, Check, Copy } from 'lucide-react';

function AIContext() {
    const [selectedStudents, setSelectedStudents] = useState([]);
    const [exportFormat, setExportFormat] = useState('json');
    const [exporting, setExporting] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleExport = async () => {
        setExporting(true);
        // Simulate export
        setTimeout(() => {
            setExporting(false);
            alert('Data exported successfully for Agentic AI consumption!');
        }, 2000);
    };

    const handleCopyContext = () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Agentic AI Context</h1>
                    <p className="text-gray-500 mt-1">Export and manage data for AI agent consumption</p>
                </div>
            </div>

            {/* AI Context Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl shadow-lg p-6 text-white">
                    <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                            <Database className="w-6 h-6" />
                        </div>
                        <h3 className="font-semibold">Data Ready</h3>
                    </div>
                    <p className="text-3xl font-bold">1,250</p>
                    <p className="text-sm opacity-80 mt-1">Students available for AI analysis</p>
                </div>

                <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl shadow-lg p-6 text-white">
                    <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                            <Brain className="w-6 h-6" />
                        </div>
                        <h3 className="font-semibold">ML Models</h3>
                    </div>
                    <p className="text-3xl font-bold">3</p>
                    <p className="text-sm opacity-80 mt-1">Trained models available</p>
                </div>

                <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl shadow-lg p-6 text-white">
                    <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                            <Sparkles className="w-6 h-6" />
                        </div>
                        <h3 className="font-semibold">AI Ready</h3>
                    </div>
                    <p className="text-3xl font-bold">100%</p>
                    <p className="text-sm opacity-80 mt-1">Data formatted for AI agents</p>
                </div>
            </div>

            {/* Export Section */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Export Data for Agentic AI</h2>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Export Format</label>
                        <div className="flex space-x-4">
                            {['json', 'csv'].map(format => (
                                <button
                                    key={format}
                                    onClick={() => setExportFormat(format)}
                                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${exportFormat === format
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                >
                                    {format.toUpperCase()}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="font-medium text-gray-900">Sample AI Context Data</h3>
                            <button onClick={handleCopyContext} className="flex items-center text-sm text-blue-600 hover:text-blue-700">
                                {copied ? <Check className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
                                {copied ? 'Copied!' : 'Copy'}
                            </button>
                        </div>
                        <pre className="text-xs text-gray-600 overflow-x-auto bg-gray-100 rounded-lg p-4 max-h-60">
                            {`{
  "context_type": "agentic_ai_ready",
  "timestamp": "2024-01-15T10:30:00Z",
  "data": {
    "student_profile": {
      "id": "STU001",
      "name": "John Smith",
      "grade": "Grade 10",
      "status": "active"
    },
    "academic_metrics": {
      "gpa": 3.5,
      "attendance": 92,
      "behavior_score": 95
    },
    "ml_predictions": {
      "dropout_risk": 0.12,
      "performance_forecast": 88
    },
    "recommendations": [
      "Consider advanced placement",
      "Continue good attendance"
    ]
  }
}`}</pre>
                    </div>

                    <button
                        onClick={handleExport}
                        disabled={exporting}
                        className="w-full py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-medium flex items-center justify-center disabled:opacity-50"
                    >
                        {exporting ? (
                            <>
                                <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                                Exporting...
                            </>
                        ) : (
                            <>
                                <Download className="w-5 h-5 mr-2" />
                                Export AI Context Data
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* How it works */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">How Agentic AI Uses This Data</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                        { step: '1', title: 'Data Export', desc: 'Student data exported in AI-friendly format' },
                        { step: '2', title: 'AI Processing', desc: 'Agentic AI models analyze patterns' },
                        { step: '3', title: 'Prediction', desc: 'Generate insights and recommendations' },
                        { step: '4', title: 'Action', desc: 'Automated interventions triggered' },
                    ].map(item => (
                        <div key={item.step} className="text-center">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                <span className="text-xl font-bold text-blue-600">{item.step}</span>
                            </div>
                            <h3 className="font-semibold text-gray-900">{item.title}</h3>
                            <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default AIContext;