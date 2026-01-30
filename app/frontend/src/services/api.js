/**
 * API Service for Pregnancy Risk Screening
 * Handles all communication with the FastAPI backend
 */

// Get API URL from environment variable or use default
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

/**
 * Submit screening data to the prediction endpoint
 * 
 * @param {object} formData - Object containing all screening form fields
 * @returns {Promise<object>} - Prediction result with risk_label and risk_probability
 * @throws {Error} - If the API request fails
 */
export async function submitScreening(formData) {
    try {
        const response = await fetch(`${API_URL}/predict`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                // Map form data to API expected field names (NO Body Temp)
                'Age': parseFloat(formData.age),
                'Systolic BP': parseFloat(formData.systolicBP),
                'Diastolic': parseFloat(formData.diastolic),
                'BS': parseFloat(formData.bloodSugar),
                'BMI': parseFloat(formData.bmi),
                'Previous Complications': parseInt(formData.previousComplications),
                'Preexisting Diabetes': parseInt(formData.preexistingDiabetes),
                'Gestational Diabetes': parseInt(formData.gestationalDiabetes),
                'Mental Health': parseInt(formData.mentalHealth),
                'Heart Rate': parseFloat(formData.heartRate)
            }),
        });

        // Handle non-OK responses
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.detail || `Server error: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        // Re-throw with more context
        if (error.message.includes('Failed to fetch')) {
            throw new Error('Unable to connect to the server. Please ensure the backend is running.');
        }
        throw error;
    }
}

/**
 * Check the health status of the API
 * 
 * @returns {Promise<object>} - Health check response
 */
export async function checkHealth() {
    try {
        const response = await fetch(`${API_URL}/health`);
        return await response.json();
    } catch (error) {
        return { status: 'error', model_loaded: false, message: 'Unable to connect to API' };
    }
}
