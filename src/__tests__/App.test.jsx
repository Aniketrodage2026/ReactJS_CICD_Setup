import { fireEvent, render, screen } from '@testing-library/react';
import App from '../App';

test('renders the Get started heading', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /get started/i })).toBeInTheDocument();
});

test('increments count on button click', () => {
  render(<App />);
  const counter = screen.getByRole('button', { name: 'Count is 0' });

  fireEvent.click(counter);
  expect(counter).toHaveTextContent('Count is 1');

  fireEvent.click(counter);
  expect(counter).toHaveTextContent('Count is 2');
});
