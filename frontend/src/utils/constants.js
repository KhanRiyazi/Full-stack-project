export const API_PREFIX = '/api/v1'

export const ENDPOINTS = {
    STUDENTS: `${API_PREFIX}/students`,
    STUDENT_BY_ID: (id) => `${API_PREFIX}/students/${id}`,
    DASHBOARD: `${API_PREFIX}/principal/dashboard`,
    AI_CONTEXT: (id) => `${API_PREFIX}/ai-context/${id}`,
    EXPORT_JSON: `${API_PREFIX}/export/students-json`,
}