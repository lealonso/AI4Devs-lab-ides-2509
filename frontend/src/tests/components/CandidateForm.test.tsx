import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import '@testing-library/jest-dom';
import CandidateForm from '../../components/candidates/CandidateForm';
import { candidatesApi } from '../../services/api/candidates.api';
import { validateEmail, validatePhone, validateRequired, validateFile } from '../../utils/validators';

// Mock del servicio API
jest.mock('../../services/api/candidates.api');

// Mock de react-router-dom
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

const renderCandidateForm = () => {
  return render(
    <BrowserRouter>
      <CandidateForm />
    </BrowserRouter>
  );
};

describe('CandidateForm Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Renderizado del formulario', () => {
    it('debe renderizar el formulario completo', () => {
      renderCandidateForm();
      
      expect(screen.getByText('Añadir Nuevo Candidato')).toBeInTheDocument();
      expect(screen.getByLabelText(/nombre/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/apellido/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/correo electrónico/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/teléfono/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/dirección/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/curriculum vitae/i)).toBeInTheDocument();
    });

    it('debe mostrar secciones de educación y experiencia', () => {
      renderCandidateForm();
      
      expect(screen.getByText('Educación')).toBeInTheDocument();
      expect(screen.getByText('Experiencia Laboral')).toBeInTheDocument();
    });
  });

  describe('Validación de campos', () => {
    it('debe mostrar error cuando el email es inválido', async () => {
      renderCandidateForm();
      
      const emailInput = screen.getByLabelText(/correo electrónico/i);
      fireEvent.change(emailInput, { target: { value: 'email-invalido' } });
      
      const submitButton = screen.getByText('Añadir Candidato');
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(screen.getByText(/correo electrónico válido/i)).toBeInTheDocument();
      });
    });

    it('debe mostrar error cuando el teléfono es inválido', async () => {
      renderCandidateForm();
      
      const phoneInput = screen.getByLabelText(/teléfono/i);
      fireEvent.change(phoneInput, { target: { value: '123' } });
      
      const submitButton = screen.getByText('Añadir Candidato');
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(screen.getByText(/teléfono válido/i)).toBeInTheDocument();
      });
    });

    it('debe mostrar error cuando los campos obligatorios están vacíos', async () => {
      renderCandidateForm();
      
      const submitButton = screen.getByText('Añadir Candidato');
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        const errorMessages = screen.getAllByText(/campo obligatorio/i);
        expect(errorMessages.length).toBeGreaterThan(0);
      });
    });

    it('debe validar que el archivo CV es requerido', async () => {
      renderCandidateForm();
      
      // Llenar otros campos
      fireEvent.change(screen.getByLabelText(/nombre/i), { target: { value: 'Juan' } });
      fireEvent.change(screen.getByLabelText(/apellido/i), { target: { value: 'Pérez' } });
      fireEvent.change(screen.getByLabelText(/correo electrónico/i), { target: { value: 'juan@example.com' } });
      fireEvent.change(screen.getByLabelText(/teléfono/i), { target: { value: '+34 600 123 456' } });
      fireEvent.change(screen.getByLabelText(/dirección/i), { target: { value: 'Calle Principal 123' } });
      
      const submitButton = screen.getByText('Añadir Candidato');
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(screen.getByText(/archivo CV es obligatorio/i)).toBeInTheDocument();
      });
    });
  });

  describe('Listas dinámicas', () => {
    it('debe agregar un nuevo registro de educación', () => {
      renderCandidateForm();
      
      const addButton = screen.getByText('+ Añadir Educación');
      fireEvent.click(addButton);
      
      const educationHeaders = screen.getAllByText(/educación \d+/i);
      expect(educationHeaders.length).toBe(2);
    });

    it('debe agregar un nuevo registro de experiencia', () => {
      renderCandidateForm();
      
      const addButton = screen.getByText('+ Añadir Experiencia');
      fireEvent.click(addButton);
      
      const experienceHeaders = screen.getAllByText(/experiencia \d+/i);
      expect(experienceHeaders.length).toBe(2);
    });

    it('no debe permitir eliminar el último registro de educación', () => {
      renderCandidateForm();
      
      const removeButtons = screen.queryAllByText('Eliminar');
      const educationRemoveButtons = removeButtons.filter(btn => 
        btn.closest('.dynamic-item')?.querySelector('h3')?.textContent?.includes('Educación')
      );
      
      expect(educationRemoveButtons.length).toBe(0);
    });

    it('debe permitir eliminar registros adicionales de educación', () => {
      renderCandidateForm();
      
      // Agregar un registro
      fireEvent.click(screen.getByText('+ Añadir Educación'));
      
      // Ahora debe haber un botón eliminar
      const removeButtons = screen.getAllByText('Eliminar');
      expect(removeButtons.length).toBeGreaterThan(0);
    });
  });

  describe('Envío del formulario', () => {
    it('debe llamar a la API cuando el formulario es válido', async () => {
      const mockCreateCandidate = jest.fn().mockResolvedValue({
        success: true,
        message: 'Candidato creado exitosamente',
        data: { id: 1 }
      });
      
      (candidatesApi.createCandidate as jest.Mock) = mockCreateCandidate;
      
      renderCandidateForm();
      
      // Llenar el formulario
      fireEvent.change(screen.getByLabelText(/nombre/i), { target: { value: 'Juan' } });
      fireEvent.change(screen.getByLabelText(/apellido/i), { target: { value: 'Pérez' } });
      fireEvent.change(screen.getByLabelText(/correo electrónico/i), { target: { value: 'juan@example.com' } });
      fireEvent.change(screen.getByLabelText(/teléfono/i), { target: { value: '+34 600 123 456' } });
      fireEvent.change(screen.getByLabelText(/dirección/i), { target: { value: 'Calle Principal 123' } });
      
      // Crear un archivo mock
      const file = new File(['test'], 'test.pdf', { type: 'application/pdf' });
      const fileInput = screen.getByLabelText(/curriculum vitae/i);
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      const submitButton = screen.getByText('Añadir Candidato');
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(mockCreateCandidate).toHaveBeenCalled();
      });
    });
  });
});

describe('Utilidades de Validación', () => {
  describe('validateEmail', () => {
    it('debe validar emails correctos', () => {
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('user.name@domain.co.uk')).toBe(true);
    });

    it('debe rechazar emails inválidos', () => {
      expect(validateEmail('invalid-email')).toBe(false);
      expect(validateEmail('test@')).toBe(false);
      expect(validateEmail('@example.com')).toBe(false);
    });
  });

  describe('validatePhone', () => {
    it('debe validar teléfonos correctos', () => {
      expect(validatePhone('+34 600 123 456')).toBe(true);
      expect(validatePhone('600123456')).toBe(true);
    });

    it('debe rechazar teléfonos inválidos', () => {
      expect(validatePhone('123')).toBe(false);
      expect(validatePhone('')).toBe(false);
    });
  });

  describe('validateRequired', () => {
    it('debe validar valores no vacíos', () => {
      expect(validateRequired('test')).toBe(true);
      expect(validateRequired(123)).toBe(true);
    });

    it('debe rechazar valores vacíos', () => {
      expect(validateRequired('')).toBe(false);
      expect(validateRequired('   ')).toBe(false);
      expect(validateRequired(null)).toBe(false);
    });
  });

  describe('validateFile', () => {
    it('debe validar archivos PDF', () => {
      const file = new File(['test'], 'test.pdf', { type: 'application/pdf' });
      const result = validateFile(file);
      expect(result.valid).toBe(true);
    });

    it('debe rechazar archivos sin tipo', () => {
      const result = validateFile(null);
      expect(result.valid).toBe(false);
    });
  });
});
