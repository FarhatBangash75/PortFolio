import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

jest.mock(
  'react-router-dom',
  () => {
    const React = require('react');
    return {
      MemoryRouter: ({ children }) => <div>{children}</div>,
      HashRouter: ({ children }) => <div>{children}</div>,
      Routes: ({ children }) => {
        const list = React.Children.toArray(children);
        const home = list.find((child) => child.props && child.props.path === '/');
        return home ? home.props.element : null;
      },
      Route: ({ element }) => element || null,
      Navigate: () => null,
      useNavigate: () => jest.fn(),
      useLocation: () => ({ pathname: '/', state: null }),
    };
  },
  { virtual: true }
);

describe('Farhat Irshad Portfolio', () => {
  test('renders hero headline, action buttons, and WhatsApp integration', () => {
    render(<App />);

    expect(
      screen.getAllByText(
        /Software Engineer \| Agentic AI Developer \| Generative AI Engineer \| Full-Stack Developer/i
      ).length
    ).toBeGreaterThan(0);
    expect(screen.getAllByRole('button', { name: /Hire Me/i }).length).toBeGreaterThan(0);
    expect(screen.getByRole('button', { name: /View Projects/i })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Download CV/i }).length).toBeGreaterThan(0);

    const waLinks = screen.getAllByRole('link', { name: /WhatsApp/i });
    expect(waLinks.some((el) => el.getAttribute('href')?.includes('https://wa.me/923075981461'))).toBe(
      true
    );
  });

  test('renders all existing projects and opens live demo modal', () => {
    render(<App />);

    expect(screen.getByText('Forest Management Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Medicine AI Healthcare Platform')).toBeInTheDocument();
    expect(screen.getByText('AI Plant Species & Disease Detection')).toBeInTheDocument();
    expect(screen.getByText('Shoba Bazaar E-Commerce Ecosystem')).toBeInTheDocument();
    expect(screen.getByText('WSSC Swat Enterprise Utility System')).toBeInTheDocument();
    expect(screen.getByText("Bill's Legal Consultancy Firm")).toBeInTheDocument();

    const demoButtons = screen.getAllByRole('button', { name: /Live Demo/i });
    fireEvent.click(demoButtons[0]);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  test('renders all required skill categories and key skills', () => {
    render(<App />);

    expect(screen.getByText('AI & Advanced Technologies')).toBeInTheDocument();
    expect(screen.getByText('Web & Full-Stack Development')).toBeInTheDocument();
    expect(screen.getByText('Other Development Skills')).toBeInTheDocument();
    expect(screen.getByText('Model Context Protocol (MCP)')).toBeInTheDocument();
    expect(screen.getByText('Retrieval-Augmented Generation (RAG)')).toBeInTheDocument();
    expect(screen.getByText('MERN Stack Development')).toBeInTheDocument();
    expect(screen.getByText('Desktop Application Development')).toBeInTheDocument();
  });

  test('validates contact form fields before submission', () => {
    render(<App />);

    const submitBtn = screen.getByRole('button', { name: /Send Message/i });
    fireEvent.click(submitBtn);

    expect(screen.getByText(/Full name is required\./i)).toBeInTheDocument();
    expect(screen.getByText(/Email address is required\./i)).toBeInTheDocument();
    expect(screen.getByText(/Subject is required\./i)).toBeInTheDocument();
    expect(screen.getByText(/Message cannot be empty\./i)).toBeInTheDocument();
  });
});
