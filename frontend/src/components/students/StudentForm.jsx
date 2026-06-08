import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X } from 'lucide-react';
import { GRADE_LEVELS, SECTIONS, STUDENT_STATUS } from '../../utils/constants';

const studentSchema = z.object({
    student_id: z.string().min(1, 'Student ID is required'),
    first_name: z.string().min(1, 'First name is required').max(100),
    last_name: z.string().min(1, 'Last name is required').max(100),
    email: z.string().email('Invalid email address'),
    phone: z.string().min(10, 'Phone number must be at least 10 digits'),
    grade_level: z.string().min(1, 'Grade level is required'),
    section: z.string().min(1, 'Section is required'),
    status: z.string().default('active'),
    card_number: z.string().min(1, 'Card number is required'),
    card_expiry_date: z.string().min(1, 'Expiry date is required'),
});

const StudentForm = ({ initialData, onSubmit, onCancel, loading }) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm({
        resolver: zodResolver(studentSchema),
        defaultValues: initialData || {
            status: 'active',
            card_expiry_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        },
    });

    const handleFormSubmit = async (data) => {
        try {
            await onSubmit(data);
        } catch (error) {
            console.error('Form submission error:', error);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between p-6 border-b">
                    <h2 className="text-xl font-semibold text-gray-900">
                        {initialData ? 'Edit Student' : 'Add New Student'}
                    </h2>
                    <button
                        onClick={onCancel}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Student ID */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Student ID *
                            </label>
                            <input
                                {...register('student_id')}
                                className="input-field"
                                placeholder="e.g., STU001"
                            />
                            {errors.student_id && (
                                <p className="mt-1 text-sm text-red-600">{errors.student_id.message}</p>
                            )}
                        </div>

                        {/* First Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                First Name *
                            </label>
                            <input
                                {...register('first_name')}
                                className="input-field"
                                placeholder="Enter first name"
                            />
                            {errors.first_name && (
                                <p className="mt-1 text-sm text-red-600">{errors.first_name.message}</p>
                            )}
                        </div>

                        {/* Last Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Last Name *
                            </label>
                            <input
                                {...register('last_name')}
                                className="input-field"
                                placeholder="Enter last name"
                            />
                            {errors.last_name && (
                                <p className="mt-1 text-sm text-red-600">{errors.last_name.message}</p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Email *
                            </label>
                            <input
                                {...register('email')}
                                type="email"
                                className="input-field"
                                placeholder="student@example.com"
                            />
                            {errors.email && (
                                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                            )}
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Phone *
                            </label>
                            <input
                                {...register('phone')}
                                className="input-field"
                                placeholder="+1234567890"
                            />
                            {errors.phone && (
                                <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                            )}
                        </div>

                        {/* Grade Level */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Grade Level *
                            </label>
                            <select {...register('grade_level')} className="input-field">
                                <option value="">Select grade level</option>
                                {GRADE_LEVELS.map(grade => (
                                    <option key={grade} value={grade}>{grade}</option>
                                ))}
                            </select>
                            {errors.grade_level && (
                                <p className="mt-1 text-sm text-red-600">{errors.grade_level.message}</p>
                            )}
                        </div>

                        {/* Section */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Section *
                            </label>
                            <select {...register('section')} className="input-field">
                                <option value="">Select section</option>
                                {SECTIONS.map(section => (
                                    <option key={section} value={section}>Section {section}</option>
                                ))}
                            </select>
                            {errors.section && (
                                <p className="mt-1 text-sm text-red-600">{errors.section.message}</p>
                            )}
                        </div>

                        {/* Status */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Status
                            </label>
                            <select {...register('status')} className="input-field">
                                {Object.entries(STUDENT_STATUS).map(([key, value]) => (
                                    <option key={value} value={value}>{key}</option>
                                ))}
                            </select>
                        </div>

                        {/* Card Number */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Card Number *
                            </label>
                            <input
                                {...register('card_number')}
                                className="input-field"
                                placeholder="CARD-001"
                            />
                            {errors.card_number && (
                                <p className="mt-1 text-sm text-red-600">{errors.card_number.message}</p>
                            )}
                        </div>

                        {/* Card Expiry Date */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Card Expiry Date *
                            </label>
                            <input
                                {...register('card_expiry_date')}
                                type="date"
                                className="input-field"
                            />
                            {errors.card_expiry_date && (
                                <p className="mt-1 text-sm text-red-600">{errors.card_expiry_date.message}</p>
                            )}
                        </div>
                    </div>

                    {/* Form Actions */}
                    <div className="flex justify-end space-x-3 pt-4 border-t">
                        <button
                            type="button"
                            onClick={onCancel}
                            className="btn-secondary"
                            disabled={loading}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn-primary"
                            disabled={loading}
                        >
                            {loading ? 'Saving...' : initialData ? 'Update Student' : 'Add Student'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default StudentForm;