import { useState, useCallback } from 'react';
import apiClient from '../api/axios';
import { handleApiError } from '../utils/helpers';

// Custom hook for API calls with loading and error states
export const useApi = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const execute = useCallback(async (apiCall, options = {}) => {
        const { onSuccess, onError, showError = true } = options;

        setLoading(true);
        setError(null);

        try {
            const response = await apiCall;

            if (onSuccess) {
                onSuccess(response.data);
            }

            return response.data;
        } catch (err) {
            const errorMessage = showError ? handleApiError(err) : err.message;
            setError(errorMessage);

            if (onError) {
                onError(errorMessage);
            }

            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    return { loading, error, execute, setError };
};

// Custom hook for fetching data
export const useFetchData = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchData = useCallback(async (url, params = {}) => {
        setLoading(true);
        setError(null);

        try {
            const response = await apiClient.get(url, { params });
            setData(response.data);
            return response.data;
        } catch (err) {
            const errorMessage = handleApiError(err);
            setError(errorMessage);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    return { data, loading, error, fetchData, setData };
};