import React, { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { CandidateFormData, EducationFormData, WorkExperienceFormData } from '../../types/candidate.types';
import { candidatesApi } from '../../services/api/candidates.api';
import { validateEmail, validatePhone, validateRequired, validateFile, validateDateRange } from '../../utils/validators';
import { ERROR_MESSAGES } from '../../utils/constants';
import './CandidateForm.css';
import SuccessModal from '../common/SuccessModal';
import LoadingSpinner from '../common/LoadingSpinner';

const CandidateForm: React.FC = () => {
  const navigate = useNavigate();
  
  // Estado inicial del formulario
  const initialFormData: CandidateFormData = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    education: [{
      institution: '',
      degree: '',
      fieldOfStudy: '',
      startDate: '',
      endDate: ''
    }],
    workExperience: [{
      company: '',
      position: '',
      description: '',
      startDate: '',
      endDate: ''
    }],
    cvFile: null
  };

  const [formData, setFormData] = useState<CandidateFormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);

  // Validar formulario completo
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Validar datos personales
    if (!validateRequired(formData.firstName)) {
      newErrors.firstName = ERROR_MESSAGES.REQUIRED_FIELD;
    }

    if (!validateRequired(formData.lastName)) {
      newErrors.lastName = ERROR_MESSAGES.REQUIRED_FIELD;
    }

    if (!validateRequired(formData.email)) {
      newErrors.email = ERROR_MESSAGES.REQUIRED_FIELD;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = ERROR_MESSAGES.INVALID_EMAIL;
    }

    if (!validateRequired(formData.phone)) {
      newErrors.phone = ERROR_MESSAGES.REQUIRED_FIELD;
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = ERROR_MESSAGES.INVALID_PHONE;
    }

    if (!validateRequired(formData.address)) {
      newErrors.address = ERROR_MESSAGES.REQUIRED_FIELD;
    }

    // Validar archivo CV
    const fileValidation = validateFile(formData.cvFile);
    if (!fileValidation.valid) {
      newErrors.cvFile = fileValidation.error || ERROR_MESSAGES.REQUIRED_FIELD;
    }

    // Validar educación (mínimo 1)
    if (formData.education.length === 0) {
      newErrors.education = 'Debe agregar al menos un registro de educación';
    } else {
      formData.education.forEach((edu, index) => {
        if (!validateRequired(edu.institution)) {
          newErrors[`education_${index}_institution`] = ERROR_MESSAGES.REQUIRED_FIELD;
        }
        if (!validateRequired(edu.degree)) {
          newErrors[`education_${index}_degree`] = ERROR_MESSAGES.REQUIRED_FIELD;
        }
        if (!validateRequired(edu.fieldOfStudy)) {
          newErrors[`education_${index}_fieldOfStudy`] = ERROR_MESSAGES.REQUIRED_FIELD;
        }
        if (!validateRequired(edu.startDate)) {
          newErrors[`education_${index}_startDate`] = ERROR_MESSAGES.REQUIRED_FIELD;
        }
        if (edu.endDate && !validateDateRange(edu.startDate, edu.endDate)) {
          newErrors[`education_${index}_endDate`] = 'La fecha de fin debe ser posterior a la fecha de inicio';
        }
      });
    }

    // Validar experiencia (mínimo 1)
    if (formData.workExperience.length === 0) {
      newErrors.workExperience = 'Debe agregar al menos un registro de experiencia laboral';
    } else {
      formData.workExperience.forEach((exp, index) => {
        if (!validateRequired(exp.company)) {
          newErrors[`workExperience_${index}_company`] = ERROR_MESSAGES.REQUIRED_FIELD;
        }
        if (!validateRequired(exp.position)) {
          newErrors[`workExperience_${index}_position`] = ERROR_MESSAGES.REQUIRED_FIELD;
        }
        if (!validateRequired(exp.startDate)) {
          newErrors[`workExperience_${index}_startDate`] = ERROR_MESSAGES.REQUIRED_FIELD;
        }
        if (exp.endDate && !validateDateRange(exp.startDate, exp.endDate)) {
          newErrors[`workExperience_${index}_endDate`] = 'La fecha de fin debe ser posterior a la fecha de inicio';
        }
      });
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Manejar cambios en campos de texto
  const handleInputChange = (field: keyof CandidateFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Limpiar error del campo al escribir
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  // Manejar cambio de archivo
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({
      ...prev,
      cvFile: file
    }));
    if (errors.cvFile) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.cvFile;
        return newErrors;
      });
    }
  };

  // Agregar educación
  const addEducation = () => {
    setFormData(prev => ({
      ...prev,
      education: [{
        institution: '',
        degree: '',
        fieldOfStudy: '',
        startDate: '',
        endDate: ''
      }, ...prev.education]
    }));
  };

  // Eliminar educación
  const removeEducation = (index: number) => {
    if (formData.education.length > 1) {
      setFormData(prev => ({
        ...prev,
        education: prev.education.filter((_, i) => i !== index)
      }));
    }
  };

  // Manejar cambios en educación
  const handleEducationChange = (index: number, field: keyof EducationFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      education: prev.education.map((edu, i) => 
        i === index ? { ...edu, [field]: value } : edu
      )
    }));
    // Limpiar error del campo
    const errorKey = `education_${index}_${field}`;
    if (errors[errorKey]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[errorKey];
        return newErrors;
      });
    }
  };

  // Agregar experiencia
  const addExperience = () => {
    setFormData(prev => ({
      ...prev,
      workExperience: [{
        company: '',
        position: '',
        description: '',
        startDate: '',
        endDate: ''
      }, ...prev.workExperience]
    }));
  };

  // Eliminar experiencia
  const removeExperience = (index: number) => {
    if (formData.workExperience.length > 1) {
      setFormData(prev => ({
        ...prev,
        workExperience: prev.workExperience.filter((_, i) => i !== index)
      }));
    }
  };

  // Manejar cambios en experiencia
  const handleExperienceChange = (index: number, field: keyof WorkExperienceFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      workExperience: prev.workExperience.map((exp, i) => 
        i === index ? { ...exp, [field]: value } : exp
      )
    }));
    // Limpiar error del campo
    const errorKey = `workExperience_${index}_${field}`;
    if (errors[errorKey]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[errorKey];
        return newErrors;
      });
    }
  };

  // Manejar envío del formulario
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    if (!formData.cvFile) {
      setErrors({ cvFile: ERROR_MESSAGES.REQUIRED_FIELD });
      return;
    }

    setLoading(true);

    try {
      const requestData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        education: formData.education,
        workExperience: formData.workExperience
      };

      await candidatesApi.createCandidate(requestData, formData.cvFile);
      
      setShowSuccessModal(true);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : ERROR_MESSAGES.UNKNOWN_ERROR;
      setErrors({ submit: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  // Manejar cierre del modal y redirección
  const handleModalClose = () => {
    setShowSuccessModal(false);
    navigate('/');
  };

  return (
    <div className="candidate-form-container">
      <div className="candidate-form-header">
        <h1>Añadir Nuevo Candidato</h1>
        <button 
          type="button" 
          className="btn-back"
          onClick={() => navigate('/')}
          aria-label="Volver al dashboard"
        >
          ← Volver
        </button>
      </div>

      <form onSubmit={handleSubmit} className="candidate-form" noValidate>
        {loading && <LoadingSpinner />}

        {/* Datos Personales */}
        <section className="form-section">
          <h2>Datos Personales</h2>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">
                Nombre <span className="required" aria-label="campo obligatorio">*</span>
              </label>
              <input
                type="text"
                id="firstName"
                value={formData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                className={errors.firstName ? 'error' : ''}
                aria-required="true"
                aria-invalid={!!errors.firstName}
                aria-describedby={errors.firstName ? 'firstName-error' : undefined}
              />
              {errors.firstName && (
                <span id="firstName-error" className="error-message" role="alert">
                  {errors.firstName}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="lastName">
                Apellido <span className="required" aria-label="campo obligatorio">*</span>
              </label>
              <input
                type="text"
                id="lastName"
                value={formData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                className={errors.lastName ? 'error' : ''}
                aria-required="true"
                aria-invalid={!!errors.lastName}
                aria-describedby={errors.lastName ? 'lastName-error' : undefined}
              />
              {errors.lastName && (
                <span id="lastName-error" className="error-message" role="alert">
                  {errors.lastName}
                </span>
              )}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">
                Correo Electrónico <span className="required" aria-label="campo obligatorio">*</span>
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className={errors.email ? 'error' : ''}
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && (
                <span id="email-error" className="error-message" role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="phone">
                Teléfono <span className="required" aria-label="campo obligatorio">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className={errors.phone ? 'error' : ''}
                aria-required="true"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
              />
              {errors.phone && (
                <span id="phone-error" className="error-message" role="alert">
                  {errors.phone}
                </span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="address">
              Dirección <span className="required" aria-label="campo obligatorio">*</span>
            </label>
            <textarea
              id="address"
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              rows={3}
              className={errors.address ? 'error' : ''}
              aria-required="true"
              aria-invalid={!!errors.address}
              aria-describedby={errors.address ? 'address-error' : undefined}
            />
            {errors.address && (
              <span id="address-error" className="error-message" role="alert">
                {errors.address}
              </span>
            )}
          </div>
        </section>

        {/* Educación */}
        <section className="form-section">
          <div className="section-header">
            <h2>Educación</h2>
            <button type="button" onClick={addEducation} className="btn-add">
              + Añadir Educación
            </button>
          </div>
          {errors.education && (
            <span className="error-message section-error" role="alert">
              {errors.education}
            </span>
          )}
          
          {formData.education.map((edu, index) => (
            <div key={index} className="dynamic-item">
              <div className="item-header">
                <h3>Educación {index + 1}</h3>
                {formData.education.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeEducation(index)}
                    className="btn-remove"
                    aria-label={`Eliminar educación ${index + 1}`}
                  >
                    Eliminar
                  </button>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor={`education_${index}_institution`}>
                    Institución <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id={`education_${index}_institution`}
                    value={edu.institution}
                    onChange={(e) => handleEducationChange(index, 'institution', e.target.value)}
                    className={errors[`education_${index}_institution`] ? 'error' : ''}
                    aria-required="true"
                    aria-invalid={!!errors[`education_${index}_institution`]}
                  />
                  {errors[`education_${index}_institution`] && (
                    <span className="error-message" role="alert">
                      {errors[`education_${index}_institution`]}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor={`education_${index}_degree`}>
                    Título/Grado <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id={`education_${index}_degree`}
                    value={edu.degree}
                    onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                    className={errors[`education_${index}_degree`] ? 'error' : ''}
                    aria-required="true"
                    aria-invalid={!!errors[`education_${index}_degree`]}
                  />
                  {errors[`education_${index}_degree`] && (
                    <span className="error-message" role="alert">
                      {errors[`education_${index}_degree`]}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor={`education_${index}_fieldOfStudy`}>
                    Campo de Estudio <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id={`education_${index}_fieldOfStudy`}
                    value={edu.fieldOfStudy}
                    onChange={(e) => handleEducationChange(index, 'fieldOfStudy', e.target.value)}
                    className={errors[`education_${index}_fieldOfStudy`] ? 'error' : ''}
                    aria-required="true"
                    aria-invalid={!!errors[`education_${index}_fieldOfStudy`]}
                  />
                  {errors[`education_${index}_fieldOfStudy`] && (
                    <span className="error-message" role="alert">
                      {errors[`education_${index}_fieldOfStudy`]}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor={`education_${index}_startDate`}>
                    Fecha de Inicio <span className="required">*</span>
                  </label>
                  <input
                    type="date"
                    id={`education_${index}_startDate`}
                    value={edu.startDate}
                    onChange={(e) => handleEducationChange(index, 'startDate', e.target.value)}
                    className={errors[`education_${index}_startDate`] ? 'error' : ''}
                    aria-required="true"
                    aria-invalid={!!errors[`education_${index}_startDate`]}
                  />
                  {errors[`education_${index}_startDate`] && (
                    <span className="error-message" role="alert">
                      {errors[`education_${index}_startDate`]}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor={`education_${index}_endDate`}>
                    Fecha de Fin (opcional)
                  </label>
                  <input
                    type="date"
                    id={`education_${index}_endDate`}
                    value={edu.endDate}
                    onChange={(e) => handleEducationChange(index, 'endDate', e.target.value)}
                    className={errors[`education_${index}_endDate`] ? 'error' : ''}
                    aria-invalid={!!errors[`education_${index}_endDate`]}
                  />
                  {errors[`education_${index}_endDate`] && (
                    <span className="error-message" role="alert">
                      {errors[`education_${index}_endDate`]}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Experiencia Laboral */}
        <section className="form-section">
          <div className="section-header">
            <h2>Experiencia Laboral</h2>
            <button type="button" onClick={addExperience} className="btn-add">
              + Añadir Experiencia
            </button>
          </div>
          {errors.workExperience && (
            <span className="error-message section-error" role="alert">
              {errors.workExperience}
            </span>
          )}
          
          {formData.workExperience.map((exp, index) => (
            <div key={index} className="dynamic-item">
              <div className="item-header">
                <h3>Experiencia {index + 1}</h3>
                {formData.workExperience.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeExperience(index)}
                    className="btn-remove"
                    aria-label={`Eliminar experiencia ${index + 1}`}
                  >
                    Eliminar
                  </button>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor={`workExperience_${index}_company`}>
                    Empresa <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id={`workExperience_${index}_company`}
                    value={exp.company}
                    onChange={(e) => handleExperienceChange(index, 'company', e.target.value)}
                    className={errors[`workExperience_${index}_company`] ? 'error' : ''}
                    aria-required="true"
                    aria-invalid={!!errors[`workExperience_${index}_company`]}
                  />
                  {errors[`workExperience_${index}_company`] && (
                    <span className="error-message" role="alert">
                      {errors[`workExperience_${index}_company`]}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor={`workExperience_${index}_position`}>
                    Posición/Cargo <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id={`workExperience_${index}_position`}
                    value={exp.position}
                    onChange={(e) => handleExperienceChange(index, 'position', e.target.value)}
                    className={errors[`workExperience_${index}_position`] ? 'error' : ''}
                    aria-required="true"
                    aria-invalid={!!errors[`workExperience_${index}_position`]}
                  />
                  {errors[`workExperience_${index}_position`] && (
                    <span className="error-message" role="alert">
                      {errors[`workExperience_${index}_position`]}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor={`workExperience_${index}_description`}>
                  Descripción (opcional)
                </label>
                <textarea
                  id={`workExperience_${index}_description`}
                  value={exp.description}
                  onChange={(e) => handleExperienceChange(index, 'description', e.target.value)}
                  rows={3}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor={`workExperience_${index}_startDate`}>
                    Fecha de Inicio <span className="required">*</span>
                  </label>
                  <input
                    type="date"
                    id={`workExperience_${index}_startDate`}
                    value={exp.startDate}
                    onChange={(e) => handleExperienceChange(index, 'startDate', e.target.value)}
                    className={errors[`workExperience_${index}_startDate`] ? 'error' : ''}
                    aria-required="true"
                    aria-invalid={!!errors[`workExperience_${index}_startDate`]}
                  />
                  {errors[`workExperience_${index}_startDate`] && (
                    <span className="error-message" role="alert">
                      {errors[`workExperience_${index}_startDate`]}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor={`workExperience_${index}_endDate`}>
                    Fecha de Fin (opcional)
                  </label>
                  <input
                    type="date"
                    id={`workExperience_${index}_endDate`}
                    value={exp.endDate}
                    onChange={(e) => handleExperienceChange(index, 'endDate', e.target.value)}
                    className={errors[`workExperience_${index}_endDate`] ? 'error' : ''}
                    aria-invalid={!!errors[`workExperience_${index}_endDate`]}
                  />
                  {errors[`workExperience_${index}_endDate`] && (
                    <span className="error-message" role="alert">
                      {errors[`workExperience_${index}_endDate`]}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Carga de CV */}
        <section className="form-section">
          <h2>Documentos</h2>
          
          <div className="form-group">
            <label htmlFor="cvFile">
              Curriculum Vitae (PDF o DOCX) <span className="required">*</span>
            </label>
            <input
              type="file"
              id="cvFile"
              accept=".pdf,.docx"
              onChange={handleFileChange}
              className={errors.cvFile ? 'error' : ''}
              aria-required="true"
              aria-invalid={!!errors.cvFile}
              aria-describedby={errors.cvFile ? 'cvFile-error' : undefined}
            />
            {formData.cvFile && (
              <p className="file-name" aria-live="polite">
                Archivo seleccionado: {formData.cvFile.name}
              </p>
            )}
            {errors.cvFile && (
              <span id="cvFile-error" className="error-message" role="alert">
                {errors.cvFile}
              </span>
            )}
          </div>
        </section>

        {/* Error general de envío */}
        {errors.submit && (
          <div className="error-message submit-error" role="alert">
            {errors.submit}
          </div>
        )}

        {/* Botones de acción */}
        <div className="form-actions">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="btn-cancel"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn-submit"
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? 'Enviando...' : 'Añadir Candidato'}
          </button>
        </div>
      </form>

      {showSuccessModal && (
        <SuccessModal
          message="Candidato añadido exitosamente al sistema"
          onClose={handleModalClose}
        />
      )}
    </div>
  );
};

export default CandidateForm;

