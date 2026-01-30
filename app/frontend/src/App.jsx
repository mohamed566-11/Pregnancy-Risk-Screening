/**
 * Pregnancy Risk Screening Application
 * Main App Component
 * 
 * This is the primary component that orchestrates the screening form,
 * handles form state, API communication, and result display.
 */

import { useState, useEffect } from 'react';
import { InputCard, ResultCard, Disclaimer, PregnancyIcon } from './components';
import { submitScreening } from './services/api';
import { translations } from './translations';

function App() {
  // Language state management
  const [lang, setLang] = useState('en');
  const t = translations[lang];

  // Form state management (WITHOUT Body Temperature)
  const [formData, setFormData] = useState({
    age: '',
    systolicBP: '',
    diastolic: '',
    bloodSugar: '',
    bmi: '',
    previousComplications: null,
    preexistingDiabetes: null,
    gestationalDiabetes: null,
    mentalHealth: null,
    heartRate: ''
  });

  // UI state management
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // Update document direction on language change
  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  /**
   * Field configuration for the screening form
   * Dynamic based on current language
   */
  const FORM_FIELDS = [
    {
      id: 'age',
      label: t.fields.age.label,
      helperText: t.fields.age.helper,
      colorVariant: 'age',
      type: 'number',
      inputProps: { min: 10, max: 60, step: 1, placeholder: `${t.ui.placeholderNum}28` }
    },
    {
      id: 'systolicBP',
      label: t.fields.systolicBP.label,
      helperText: t.fields.systolicBP.helper,
      colorVariant: 'bp',
      type: 'number',
      inputProps: { min: 60, max: 250, step: 1, placeholder: `${t.ui.placeholderNum}120` }
    },
    {
      id: 'diastolic',
      label: t.fields.diastolic.label,
      helperText: t.fields.diastolic.helper,
      colorVariant: 'bp',
      type: 'number',
      inputProps: { min: 40, max: 150, step: 1, placeholder: `${t.ui.placeholderNum}80` }
    },
    {
      id: 'bloodSugar',
      label: t.fields.bloodSugar.label,
      helperText: t.fields.bloodSugar.helper,
      colorVariant: 'bs',
      type: 'number',
      inputProps: { min: 1, max: 20, step: 0.1, placeholder: `${t.ui.placeholderNum}6.5` }
    },
    {
      id: 'bmi',
      label: t.fields.bmi.label,
      helperText: t.fields.bmi.helper,
      colorVariant: 'bmi',
      type: 'number',
      inputProps: { min: 10, max: 60, step: 0.1, placeholder: `${t.ui.placeholderNum}24.5` }
    },
    {
      id: 'previousComplications',
      label: t.fields.previousComplications.label,
      helperText: t.fields.previousComplications.helper,
      colorVariant: 'complications',
      type: 'toggle'
    },
    {
      id: 'preexistingDiabetes',
      label: t.fields.preexistingDiabetes.label,
      helperText: t.fields.preexistingDiabetes.helper,
      colorVariant: 'diabetes',
      type: 'toggle'
    },
    {
      id: 'gestationalDiabetes',
      label: t.fields.gestationalDiabetes.label,
      helperText: t.fields.gestationalDiabetes.helper,
      colorVariant: 'diabetes',
      type: 'toggle'
    },
    {
      id: 'mentalHealth',
      label: t.fields.mentalHealth.label,
      helperText: t.fields.mentalHealth.helper,
      colorVariant: 'mental',
      type: 'toggle'
    },
    {
      id: 'heartRate',
      label: t.fields.heartRate.label,
      helperText: t.fields.heartRate.helper,
      colorVariant: 'heart',
      type: 'number',
      inputProps: { min: 40, max: 200, step: 1, placeholder: `${t.ui.placeholderNum}75` }
    }
  ];

  /**
   * Handle input value changes from any field
   */
  const handleFieldChange = (fieldId, value) => {
    setFormData(prev => ({
      ...prev,
      [fieldId]: value
    }));

    if (result) setResult(null);
    if (error) setError(null);
  };

  /**
   * Validate that all required fields have values
   */
  const validateForm = () => {
    for (const key in formData) {
      if (formData[key] === '' || formData[key] === null) {
        return false;
      }
    }
    return true;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setError(t.ui.errorFields);
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const prediction = await submitScreening(formData);
      setResult(prediction);
    } catch (err) {
      setError(err.message || 'An error occurred while processing your request.');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Reset the form
   */
  const handleReset = () => {
    setFormData({
      age: '',
      systolicBP: '',
      diastolic: '',
      bloodSugar: '',
      bmi: '',
      previousComplications: null,
      preexistingDiabetes: null,
      gestationalDiabetes: null,
      mentalHealth: null,
      heartRate: ''
    });
    setResult(null);
    setError(null);
  };

  /**
   * Toggle between Arabic and English
   */
  const toggleLanguage = () => {
    setLang(prev => prev === 'en' ? 'ar' : 'en');
  };

  return (
    <div className={`app-container ${lang === 'ar' ? 'rtl' : 'ltr'}`}>
      {/* Language Toggle Button */}
      <div className="language-switch">
        <button onClick={toggleLanguage} className="lang-btn">
          {lang === 'en' ? 'العربية' : 'English'}
        </button>
      </div>

      {/* Header Section */}
      <header className="app-header">
        <h1 className="app-title">
          <PregnancyIcon className="app-title-svg" />
          {t.title}
        </h1>
        <p className="app-subtitle">
          {t.subtitle}
        </p>
      </header>

      {/* Main Screening Form */}
      <form onSubmit={handleSubmit}>
        <div className="screening-form">
          {FORM_FIELDS.map((field) => (
            <InputCard
              key={field.id}
              id={field.id}
              label={field.label}
              helperText={field.helperText}
              colorVariant={field.colorVariant}
              value={formData[field.id]}
              onChange={handleFieldChange}
              type={field.type}
              inputProps={field.inputProps}
              lang={lang}
            />
          ))}
        </div>

        {/* Submit Section */}
        <div className="submit-section">
          <button
            type="submit"
            className={`submit-button ${isLoading ? 'submit-button--loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                {t.analyzing}
              </>
            ) : (
              t.assessRisk
            )}
          </button>

          {(result || error) && (
            <button
              type="button"
              onClick={handleReset}
              className="reset-button"
            >
              {t.resetForm}
            </button>
          )}
        </div>
      </form>

      {/* Error Message */}
      {error && (
        <div className="error-message">
          <div className="error-message__title">{t.errorTitle}</div>
          <p className="error-message__text">{error}</p>
        </div>
      )}

      {/* Result Display */}
      {result && (
        <section className="result-section" aria-label="Screening Result">
          <ResultCard
            riskLevel={result.risk_level}
            riskProbability={result.risk_probability}
            message={result.message}
            translations={t}
          />
        </section>
      )}

      {/* Medical Disclaimer */}
      <Disclaimer translations={t} />

      {/* Footer */}
      <footer className="app-footer">
        <p>{t.footer}</p>
      </footer>
    </div>
  );
}

export default App;
