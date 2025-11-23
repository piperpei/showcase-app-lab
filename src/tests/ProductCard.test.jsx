import { render, screen } from '@testing-library/react';
import ProductCard from '../components/ProductCard';
import { MemoryRouter } from 'react-router-dom';

test('renders product card with name, description, origin, and price', () => {
  const product = {
    id: 1,
    name: 'Vanilla Bean',
    description: 'Medium Roast, nutty flavor',
    origin: 'Columbia',
    price: 10,
  };

  render(
    <MemoryRouter>
      <ProductCard product={product} />
    </MemoryRouter>
  );

  expect(screen.getByText(/Vanilla Bean/i)).toBeInTheDocument();
  expect(screen.getByText(/Medium Roast/i)).toBeInTheDocument();
  expect(screen.getByText(/Columbia/i)).toBeInTheDocument();
  expect(screen.getByText(/\$10/i)).toBeInTheDocument();
});