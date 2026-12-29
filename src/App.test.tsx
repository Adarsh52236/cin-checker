import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('App', () => {
  it('renders the heading and input box', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /company numbers, decoded\./i })
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText(/cin or llpin list, one per line/i)
    ).toBeInTheDocument();
  });

  it('loads example entries and shows valid and invalid summary', () => {
    render(<App />);
    const exampleButtons = screen.getAllByRole('button', {
      name: /try an example/i,
    });
    fireEvent.click(exampleButtons[0]);

    expect(screen.getByText('L17110MH1973PLC019786')).toBeInTheDocument();
    expect(screen.getByText('AAA-1234')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /valid \(7\)/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /invalid \(2\)/i })).toBeInTheDocument();
  });

  it('filters between valid and invalid results and clears input', () => {
    render(<App />);
    const textarea = screen.getByLabelText(/cin or llpin list, one per line/i);
    fireEvent.change(textarea, {
      target: { value: 'L17110MH1973PLC019786\nU72200XX2020PTC123456' },
    });

    expect(screen.getByText('L17110MH1973PLC019786')).toBeInTheDocument();
    expect(screen.getByText('U72200XX2020PTC123456')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /invalid \(1\)/i }));
    expect(screen.queryByText('L17110MH1973PLC019786')).not.toBeInTheDocument();
    expect(screen.getByText('U72200XX2020PTC123456')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /clear/i }));
    expect(textarea).toHaveValue('');
  });
});
