/**
 * Disclaimer Component
 * Premium medical disclaimer with glassmorphism and warning styling.
 */

import PropTypes from 'prop-types';

const WarningIcon = () => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ width: '20px', height: '20px', color: '#FCD34D' }}
    >
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
);

const ShieldIcon = () => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ width: '18px', height: '18px', margin: '0 8px', color: 'rgba(255, 255, 255, 0.5)' }}
    >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
);

function Disclaimer({ translations }) {
    if (!translations) return null;

    return (
        <div className="disclaimer" role="alert" aria-label="Medical disclaimer">
            <div className="disclaimer__title">
                <WarningIcon />
                <span style={{ margin: '0 8px' }}>{translations.disclaimerTitle}</span>
            </div>
            <p className="disclaimer__text">
                {translations.disclaimerText}
            </p>
            <div style={{
                marginTop: '16px',
                display: 'flex',
                alignItems: 'center',
                fontSize: '0.85rem',
                color: 'rgba(255, 255, 255, 0.5)'
            }}>
                <ShieldIcon />
                <span>{translations.privacyNote}</span>
            </div>
        </div>
    );
}

Disclaimer.propTypes = {
    translations: PropTypes.object.isRequired
};

export default Disclaimer;
