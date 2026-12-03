import React, { useState } from 'react';
import styles from '../App.module.css';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  consent: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};
  const trimmedName = values.fullName.trim();
  const trimmedEmail = values.email.trim();

  if (!trimmedName) {
    errors.fullName = 'Full name is required.';
  } else if (trimmedName.length < 2 || trimmedName.length > 80) {
    errors.fullName = 'Full name must be between 2 and 80 characters.';
  }

  if (!trimmedEmail) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.consent) {
    errors.consent = 'You must check the consent box to continue.';
  }

  return errors;
}

export default function RegistrationForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;

    setFormData((prev) => ({ ...prev, [name]: nextValue }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setFormData(INITIAL_FORM);
  }

  function handleReset() {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  }

  return (
    <section id="register" className={styles.registerSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Register for Updates</h2>
          <p className={styles.sectionDesc}>
            Preview seasonal menu announcements with a local UI confirmation. No
            personal data is collected or transmitted.
          </p>
        </div>

        <div className={styles.formCard}>
          {submitted ? (
            <div className={styles.successBox} role="status">
              <h3 className={styles.successTitle}>Thank you for registering.</h3>
              <p className={styles.successText}>
                This is a local UI confirmation only. No personal data was
                collected or transmitted.
              </p>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={handleReset}
              >
                Register Again
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className={styles.formGrid}>
                <div className={`${styles.field} ${styles.fieldFull}`}>
                  <label htmlFor="fullName" className={styles.label}>
                    Full name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    className={styles.input}
                    placeholder="Aarav Sharma"
                    value={formData.fullName}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.fullName)}
                    required
                  />
                  {errors.fullName && (
                    <p className={styles.fieldError} role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className={`${styles.field} ${styles.fieldFull}`}>
                  <label htmlFor="email" className={styles.label}>
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={styles.input}
                    placeholder="aarav@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    required
                  />
                  {errors.email && (
                    <p className={styles.fieldError} role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className={styles.checkboxField}>
                  <input
                    id="consent"
                    name="consent"
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.consent}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.consent)}
                    required
                  />
                  <label htmlFor="consent" className={styles.checkboxLabel}>
                    I agree to this local registration preview (no personal data
                    is collected or transmitted).
                  </label>
                </div>
                {errors.consent && (
                  <p
                    className={`${styles.fieldError} ${styles.fieldFull}`}
                    role="alert"
                  >
                    {errors.consent}
                  </p>
                )}
              </div>

              <div className={styles.formFooter}>
                <p className={styles.privacyNote}>
                  Local UI confirmation only — no backend submission.
                </p>
                <button type="submit" className={styles.primaryBtn}>
                  Register
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
