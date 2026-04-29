import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import SignupForm from '../../src/components/auth/SignupForm';
import LoginForm from '../../src/components/auth/LoginForm';
import { storage } from '../../src/lib/storage';

describe('auth flow', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('submits the signup form and creates a session', () => {
    render(<SignupForm />);
    
    fireEvent.change(screen.getByTestId('auth-signup-email'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByTestId('auth-signup-password'), { target: { value: 'password123' } });
    fireEvent.click(screen.getByTestId('auth-signup-submit'));
    
    const session = storage.getSession();
    expect(session).not.toBeNull();
    expect(session?.email).toBe('test@example.com');
  });

  it('shows an error for duplicate signup email', () => {
    storage.setUsers([{ id: '1', email: 'duplicate@example.com', password: 'pw', createdAt: 'date' }]);
    
    render(<SignupForm />);
    fireEvent.change(screen.getByTestId('auth-signup-email'), { target: { value: 'duplicate@example.com' } });
    fireEvent.change(screen.getByTestId('auth-signup-password'), { target: { value: 'password123' } });
    fireEvent.click(screen.getByTestId('auth-signup-submit'));
    
    expect(screen.getByText('User already exists')).toBeInTheDocument();
  });

  it('submits the login form and stores the active session', () => {
    storage.setUsers([{ id: '2', email: 'login@example.com', password: 'password123', createdAt: 'date' }]);
    
    render(<LoginForm />);
    fireEvent.change(screen.getByTestId('auth-login-email'), { target: { value: 'login@example.com' } });
    fireEvent.change(screen.getByTestId('auth-login-password'), { target: { value: 'password123' } });
    fireEvent.click(screen.getByTestId('auth-login-submit'));
    
    const session = storage.getSession();
    expect(session).not.toBeNull();
    expect(session?.email).toBe('login@example.com');
  });

  it('shows an error for invalid login credentials', () => {
    render(<LoginForm />);
    fireEvent.change(screen.getByTestId('auth-login-email'), { target: { value: 'wrong@example.com' } });
    fireEvent.change(screen.getByTestId('auth-login-password'), { target: { value: 'wrong' } });
    fireEvent.click(screen.getByTestId('auth-login-submit'));
    
    expect(screen.getByText('Invalid email or password')).toBeInTheDocument();
  });
});
