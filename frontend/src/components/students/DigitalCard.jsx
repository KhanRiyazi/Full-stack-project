import { QRCodeSVG } from 'qrcode.react';
import {
    Download, Share2, RefreshCw, User, GraduationCap,
    Calendar, CreditCard, Mail, Linkedin, Send, Copy, Check,
    X, Facebook, MessageCircle
} from 'lucide-react';
import { useState, useRef } from 'react';
import { formatDate } from '../../utils/helpers';

const DigitalCard = ({ student, onRenew }) => {
    const [showShareModal, setShowShareModal] = useState(false);
    const [copied, setCopied] = useState(false);
    const cardRef = useRef(null);

    const studentData = {
        student_id: student.student_id,
        name: student.full_name,
        card_number: student.card_number,
        grade: student.grade_level,
        email: student.email || `${student.student_id}@school.edu`,
    };

    const cardUrl = `${window.location.origin}/students/${student.id}/card`;
    const shareText = `🎓 ${student.full_name}'s Student Digital Card\nID: ${student.student_id}\nGrade: ${student.grade_level}\nVerified ✅`;
    const encodedShareText = encodeURIComponent(shareText);
    const encodedUrl = encodeURIComponent(cardUrl);

    const shareLinks = {
        gmail: `https://mail.google.com/mail/?view=cm&fs=1&su=${encodeURIComponent(`${student.full_name}'s Student Card`)}&body=${encodedShareText}%0A%0A${encodedUrl}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
        whatsapp: `https://wa.me/?text=${encodedShareText}%0A%0A${encodedUrl}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedShareText}`,
        telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedShareText}`,
    };

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(`${shareText}\n\n${cardUrl}`);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const handleNativeShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: `${student.full_name}'s Student Card`,
                    text: shareText,
                    url: cardUrl,
                });
            } catch (error) {
                console.log('Share cancelled');
            }
        } else {
            setShowShareModal(true);
        }
    };

    const handleDownload = async () => {
        try {
            const html2canvas = (await import('html2canvas')).default;
            const canvas = await html2canvas(cardRef.current, {
                scale: 2,
                backgroundColor: null,
                useCORS: true,
            });
            const link = document.createElement('a');
            link.download = `${student.full_name.replace(/\s+/g, '_')}_Student_Card.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
        } catch (error) {
            console.error('Download failed:', error);
            alert('Please install html2canvas: npm install html2canvas');
        }
    };

    return (
        <div className="max-w-md mx-auto">
            {/* Digital Card */}
            <div
                ref={cardRef}
                id="digital-card"
                className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-2xl shadow-2xl overflow-hidden transform transition-all hover:scale-[1.02]"
            >
                {/* Card Header with Holographic Effect */}
                <div className="relative p-6 text-white overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

                    <div className="relative">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center space-x-2">
                                <GraduationCap className="w-10 h-10" />
                                <div>
                                    <p className="text-xs font-medium opacity-80">INSTITUTION</p>
                                    <p className="text-sm font-bold">Student Digital Card</p>
                                </div>
                            </div>
                            <span className="text-xs font-medium bg-white/20 backdrop-blur-sm rounded-full px-3 py-1.5 border border-white/30">
                                VERIFIED ✓
                            </span>
                        </div>

                        {/* Student Info */}
                        <div className="space-y-5">
                            <div className="flex items-center space-x-4">
                                <div className="w-20 h-20 bg-gradient-to-br from-white/20 to-white/10 rounded-full flex items-center justify-center border-2 border-white/30 backdrop-blur-sm">
                                    {student.profile_picture ? (
                                        <img src={student.profile_picture} alt={student.full_name} className="w-full h-full rounded-full object-cover" />
                                    ) : (
                                        <User className="w-10 h-10" />
                                    )}
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold tracking-tight">{student.full_name}</h3>
                                    <p className="text-sm opacity-80 font-mono">{student.student_id}</p>
                                    <p className="text-xs opacity-70 mt-1">Grade: {student.grade_level}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3.5 border border-white/20">
                                    <div className="flex items-center space-x-2">
                                        <GraduationCap className="w-4 h-4 opacity-70" />
                                        <span className="text-xs opacity-70">DEPARTMENT</span>
                                    </div>
                                    <p className="text-base font-semibold mt-1">{student.department || 'General'}</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3.5 border border-white/20">
                                    <div className="flex items-center space-x-2">
                                        <CreditCard className="w-4 h-4 opacity-70" />
                                        <span className="text-xs opacity-70">CARD NO.</span>
                                    </div>
                                    <p className="text-base font-semibold mt-1 font-mono">{student.card_number}</p>
                                </div>
                            </div>

                            <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center space-x-2">
                                    <Calendar className="w-4 h-4 opacity-70" />
                                    <span className="opacity-80">Valid: {formatDate(student.card_issue_date)} - {formatDate(student.card_expiry_date)}</span>
                                </div>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${student.status === 'active' ? 'bg-green-400/20 text-green-200' : 'bg-red-400/20 text-red-200'
                                    }`}>
                                    {student.status?.toUpperCase() || 'ACTIVE'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* QR Code Section */}
                <div className="bg-white/95 backdrop-blur-sm p-6">
                    <div className="flex justify-center">
                        <div className="bg-white p-4 rounded-xl shadow-inner border border-gray-100">
                            <QRCodeSVG
                                value={student.qr_code_data || JSON.stringify({
                                    student_id: student.student_id,
                                    name: student.full_name,
                                    card_number: student.card_number,
                                    grade: student.grade_level,
                                    email: studentData.email,
                                })}
                                size={140}
                                level="H"
                                includeMargin={true}
                                className="rounded-lg"
                            />
                        </div>
                    </div>
                    <p className="text-center text-xs text-gray-400 mt-3 font-medium">
                        SCAN QR FOR VERIFICATION
                    </p>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center space-x-3 mt-6">
                <button onClick={handleDownload} className="flex items-center px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                </button>
                <button onClick={handleNativeShare} className="flex items-center px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                </button>
                {onRenew && (
                    <button onClick={onRenew} className="flex items-center px-4 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-sm">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Renew
                    </button>
                )}
            </div>

            {/* Share Modal */}
            {showShareModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={() => setShowShareModal(false)}>
                    <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm mx-4" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-gray-900">Share Student Card</h3>
                            <button onClick={() => setShowShareModal(false)} className="text-gray-400 hover:text-gray-600">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-6">
                            <a href={shareLinks.gmail} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-3 rounded-xl hover:bg-gray-50 transition-all group">
                                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-2 group-hover:bg-red-200 transition-all">
                                    <Mail className="w-6 h-6 text-red-600" />
                                </div>
                                <span className="text-xs font-medium text-gray-600">Gmail</span>
                            </a>
                            <a href={shareLinks.linkedin} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-3 rounded-xl hover:bg-gray-50 transition-all group">
                                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-2 group-hover:bg-blue-200 transition-all">
                                    <Linkedin className="w-6 h-6 text-blue-700" />
                                </div>
                                <span className="text-xs font-medium text-gray-600">LinkedIn</span>
                            </a>
                            <a href={shareLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-3 rounded-xl hover:bg-gray-50 transition-all group">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-2 group-hover:bg-green-200 transition-all">
                                    <MessageCircle className="w-6 h-6 text-green-600" />
                                </div>
                                <span className="text-xs font-medium text-gray-600">WhatsApp</span>
                            </a>
                            <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-3 rounded-xl hover:bg-gray-50 transition-all group">
                                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-2 group-hover:bg-blue-200 transition-all">
                                    <Facebook className="w-6 h-6 text-blue-600" />
                                </div>
                                <span className="text-xs font-medium text-gray-600">Facebook</span>
                            </a>
                            <a href={shareLinks.telegram} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-3 rounded-xl hover:bg-gray-50 transition-all group">
                                <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center mb-2 group-hover:bg-sky-200 transition-all">
                                    <Send className="w-6 h-6 text-sky-600" />
                                </div>
                                <span className="text-xs font-medium text-gray-600">Telegram</span>
                            </a>
                            <button onClick={handleCopyLink} className="flex flex-col items-center p-3 rounded-xl hover:bg-gray-50 transition-all group">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all ${copied ? 'bg-green-100' : 'bg-gray-100 group-hover:bg-gray-200'}`}>
                                    {copied ? <Check className="w-6 h-6 text-green-600" /> : <Copy className="w-6 h-6 text-gray-600" />}
                                </div>
                                <span className="text-xs font-medium text-gray-600">{copied ? 'Copied!' : 'Copy Link'}</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DigitalCard;