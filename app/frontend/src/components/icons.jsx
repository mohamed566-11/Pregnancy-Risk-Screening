/**
 * Medical Icons Component
 * SVG icons for each input field in the screening form
 */

// Age Icon - Calendar/Person
export const AgeIcon = ({ className = "" }) => (
    <svg className={`field-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="5" />
        <path d="M20 21a8 8 0 0 0-16 0" />
    </svg>
);

// Blood Pressure Icon - Heart with pulse
export const BloodPressureIcon = ({ className = "" }) => (
    <svg className={`field-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
    </svg>
);

// Blood Sugar Icon - Droplet
export const BloodSugarIcon = ({ className = "" }) => (
    <svg className={`field-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
        <path d="M9.5 15a2.5 2.5 0 0 0 5 0" />
    </svg>
);

// BMI Icon - Scale/Weight
export const BMIIcon = ({ className = "" }) => (
    <svg className={`field-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3a9 9 0 1 0 9 9" />
        <path d="M12 7v5l3 3" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

// Temperature Icon - Thermometer
export const TemperatureIcon = ({ className = "" }) => (
    <svg className={`field-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
        <circle cx="12" cy="17" r="1" />
    </svg>
);

// Diabetes Icon - Activity/Medical Cross
export const DiabetesIcon = ({ className = "" }) => (
    <svg className={`field-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
);

// Mental Health Icon - Brain
export const MentalHealthIcon = ({ className = "" }) => (
    <svg className={`field-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
        <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
        <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
        <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
        <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
        <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
        <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
        <path d="M6 18a4 4 0 0 1-1.967-.516" />
        <path d="M19.967 17.484A4 4 0 0 1 18 18" />
    </svg>
);

// Heart Rate Icon - Heart with pulse line
export const HeartRateIcon = ({ className = "" }) => (
    <svg className={`field-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
);

// Complications Icon - Alert Triangle
export const ComplicationsIcon = ({ className = "" }) => (
    <svg className={`field-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
    </svg>
);

// Pregnancy Icon - Baby/Maternity
export const PregnancyIcon = ({ className = "" }) => (
    <svg className={`field-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="4.5" r="2.5" />
        <path d="m10.2 15.5-1.1 5.1a1 1 0 0 0 .9 1.2h4a1 1 0 0 0 .9-1.2l-1.1-5.1" />
        <path d="M15.5 9.5c0 1-1.5 3.5-3.5 3.5s-3.5-2.5-3.5-3.5S10 7 12 7s3.5 1.5 3.5 2.5Z" />
        <path d="M8 14.5a5 5 0 0 0 8 0" />
    </svg>
);

// Get icon by field ID
export const getFieldIcon = (fieldId) => {
    const iconMap = {
        age: AgeIcon,
        systolicBP: BloodPressureIcon,
        diastolic: BloodPressureIcon,
        bloodSugar: BloodSugarIcon,
        bodyTemp: TemperatureIcon,
        bmi: BMIIcon,
        previousComplications: ComplicationsIcon,
        preexistingDiabetes: DiabetesIcon,
        gestationalDiabetes: DiabetesIcon,
        mentalHealth: MentalHealthIcon,
        heartRate: HeartRateIcon
    };

    return iconMap[fieldId] || AgeIcon;
};

export default {
    AgeIcon,
    BloodPressureIcon,
    BloodSugarIcon,
    BMIIcon,
    TemperatureIcon,
    DiabetesIcon,
    MentalHealthIcon,
    HeartRateIcon,
    ComplicationsIcon,
    PregnancyIcon,
    getFieldIcon
};
