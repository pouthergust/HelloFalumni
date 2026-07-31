import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

const mockOnAuthStateChanged = jest.fn();

jest.mock('./services/firebase', () => ({
  auth: {
    currentUser: null,
  },
}));

jest.mock('firebase/auth', () => ({
  GoogleAuthProvider: jest.fn(),
  browserLocalPersistence: {},
  onAuthStateChanged: (...args: unknown[]) => mockOnAuthStateChanged(...args),
  setPersistence: jest.fn(() => Promise.resolve()),
  signInWithEmailAndPassword: jest.fn(() => Promise.resolve()),
  signInWithPopup: jest.fn(() => Promise.resolve()),
  signOut: jest.fn(() => Promise.resolve()),
}));

beforeEach(() => {
  mockOnAuthStateChanged.mockImplementation((_auth: unknown, callback: (user: null) => void) => {
    callback(null);
    return jest.fn();
  });
});

afterEach(() => {
  window.history.pushState({}, '', '/');
});

test('redireciona a rota inicial para a tela de login', async () => {
  render(<App />);

  expect(await screen.findByText(/Entre com o Google/i)).toBeInTheDocument();
  expect(window.location.pathname).toBe('/login');
});

test('protege a rota home quando não há usuário autenticado', async () => {
  window.history.pushState({}, '', '/home');

  render(<App />);

  expect(await screen.findByText(/Entre com o Google/i)).toBeInTheDocument();
  expect(window.location.pathname).toBe('/login');
});
