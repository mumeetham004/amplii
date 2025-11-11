import { render, screen } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import App from './App';

test('renders the header', () => {
  render(
    <Router>
      <App />
    </Router>
  );
  const headingElement = screen.getByText(/Amplii/i);
  expect(headingElement).toBeInTheDocument();
});
