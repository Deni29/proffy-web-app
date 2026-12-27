import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';
import api from './services/api';

vi.mock('./services/api', () => ({ default: { get: vi.fn(), post: vi.fn() } }));
const get = vi.mocked(api.get);
const post = vi.mocked(api.post);
const teacher = {
  id: 1, name: 'Maria Teste', subject: 'Matemática', avatar: 'https://example.invalid/avatar.png',
  bio: 'Professora de matemática', cost: 1000, whatsapp: '244900000000',
};

beforeEach(() => {
  vi.resetAllMocks();
  window.history.replaceState({}, '', '/');
  get.mockResolvedValue({ data: { total: 12 } });
  post.mockResolvedValue({ data: {} });
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe('Proffy application after dependency migration', () => {
  it('renders the landing page and connection total', async () => {
    render(<App />);
    expect(await screen.findByText(/Total de 12 conexões/)).toBeTruthy();
    expect(screen.getByRole('link', { name: /Estudar/ }).getAttribute('href')).toBe('/study');
    expect(screen.getByRole('link', { name: /Dar aulas/ }).getAttribute('href')).toBe('/give-classes');
  });

  it('navigates to the study route, filters classes and records a contact', async () => {
    get.mockImplementation(async (url) => ({ data: url === 'classes' ? [teacher] : { total: 12 } }));
    render(<App />);
    fireEvent.click(screen.getByRole('link', { name: /Estudar/ }));
    fireEvent.change(screen.getByLabelText('Matéria'), { target: { value: 'Matemática' } });
    fireEvent.change(screen.getByLabelText('Dia da semana'), { target: { value: '1' } });
    fireEvent.change(screen.getByLabelText('Hora'), { target: { value: '09:00' } });
    fireEvent.click(screen.getByRole('button', { name: 'Buscar' }));
    expect(await screen.findByText('Maria Teste')).toBeTruthy();
    expect(get).toHaveBeenCalledWith('classes', { params: { subject: 'Matemática', week_day: '1', time: '09:00' } });
    const contact = screen.getByRole('link', { name: /Entrar em contato/ });
    expect(contact.getAttribute('rel')).toContain('noopener');
    expect(contact.getAttribute('href')).toBe('https://wa.me/244900000000');
    // Prevent an actual external navigation while testing the handler.
    contact.addEventListener('click', event => event.preventDefault());
    fireEvent.click(contact);
    expect(post).toHaveBeenCalledWith('connections', { user_id: 1 });
  });

  it('creates a class and returns to the landing page', async () => {
    vi.spyOn(window, 'alert').mockImplementation(() => {});
    window.history.replaceState({}, '', '/give-classes');
    render(<App />);
    fireEvent.change(screen.getByLabelText('Nome completo'), { target: { value: 'Maria Teste' } });
    fireEvent.change(screen.getByLabelText('Avatar'), { target: { value: teacher.avatar } });
    fireEvent.change(screen.getByLabelText('WhatsApp'), { target: { value: teacher.whatsapp } });
    fireEvent.change(screen.getByLabelText('Biografia'), { target: { value: teacher.bio } });
    fireEvent.change(screen.getByLabelText('Matéria'), { target: { value: teacher.subject } });
    fireEvent.change(screen.getByLabelText('Custo da sua hora por aula'), { target: { value: '1000' } });
    fireEvent.change(screen.getByLabelText('Das'), { target: { value: '09:00' } });
    fireEvent.change(screen.getByLabelText('Até'), { target: { value: '10:00' } });
    fireEvent.click(screen.getByRole('button', { name: 'Salvar cadastro' }));
    await waitFor(() => expect(post).toHaveBeenCalledWith('classes', {
      name: teacher.name, avatar: teacher.avatar, whatsapp: teacher.whatsapp,
      bio: teacher.bio, subject: teacher.subject, cost: 1000,
      schedule: [{ week_day: 0, from: '09:00', to: '10:00' }],
    }));
    await waitFor(() => expect(window.location.pathname).toBe('/'));
  });

  it('shows the registration failure without navigating away', async () => {
    const alert = vi.spyOn(window, 'alert').mockImplementation(() => {});
    post.mockRejectedValue(new Error('API unavailable'));
    window.history.replaceState({}, '', '/give-classes');
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Salvar cadastro' }));
    await waitFor(() => expect(alert).toHaveBeenCalledWith('Erro no cadastro!'));
    expect(window.location.pathname).toBe('/give-classes');
  });
});
