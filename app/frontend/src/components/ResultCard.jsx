/**
 * ResultCard Component
 * Premium display for prediction results with glassmorphism and animations.
 * Shows different glowing effects for Low Risk vs High Risk outcomes.
 */

import PropTypes from 'prop-types';

const CheckIcon = () => (
    <svg
        className="result-icon result-icon--success"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ width: '64px', height: '64px', color: '#10B981' }}
    >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
);

const AlertIcon = () => (
    <svg
        className="result-icon result-icon--warning"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ width: '64px', height: '64px', color: '#EF4444' }}
    >
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
);

const WarningIcon = () => (
    <svg
        className="result-icon result-icon--moderate"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ width: '64px', height: '64px', color: '#F59E0B' }}
    >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
);

function ResultCard({ riskLevel, riskProbability, message, translations }) {
    // Determine card variant and icon based on risk level
    const isLowRisk = riskLevel === 'Low Risk';
    const isModerateRisk = riskLevel === 'Moderate Risk';
    const isHighRisk = riskLevel === 'High Risk';

    const cardVariant = isLowRisk ? 'low' : isModerateRisk ? 'moderate' : 'high';

    // Calculate percentage and apply Medical UX display guards
    const percentValue = riskProbability * 100;

    // Smart display: prevent misleading 0% or 100%
    let probabilityPercent;
    if (percentValue <= 1) {
        probabilityPercent = '< 1';
    } else if (percentValue >= 95) {
        probabilityPercent = '> 95';
    } else {
        probabilityPercent = percentValue.toFixed(1);
    }

    return (
        <div className={`result-card result-card--${cardVariant}`}>
            <div className="result-card__icon" role="img" aria-label={riskLevel}>
                {isLowRisk && <CheckIcon />}
                {isModerateRisk && <WarningIcon />}
                {isHighRisk && <AlertIcon />}
            </div>

            <h2 className="result-card__label">
                {riskLevel}
            </h2>

            <p className="result-card__probability">
                {translations.riskProbability}: <span className="result-card__probability-value">{probabilityPercent}%</span>
            </p>

            <p style={{
                fontSize: '0.95rem',
                color: 'rgba(255, 255, 255, 0.85)',
                marginTop: '20px',
                lineHeight: '1.7',
                textAlign: 'center'
            }}>
                {message}
            </p>
        </div>
    );
}

ResultCard.propTypes = {
    riskLevel: PropTypes.string.isRequired,
    riskProbability: PropTypes.number.isRequired,
    message: PropTypes.string.isRequired,
    translations: PropTypes.object.isRequired
};

export default ResultCard;
