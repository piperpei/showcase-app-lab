import { render, screen } from '@testing-library/react';
import ProductList from '../pages/ProductList';
import { MemoryRouter } from 'react-router-dom';

const products = [
  { id: 1, name: 'Vanilla Bean', description: 'Medium Roast', origin: 'Columbia', price: 10 },
  { id: 2, name: 'House Blend', description: 'Dark Roast', origin: 'Vietnam', price: 12 },
];

test('renders product list', () => {
  render(
    <MemoryRouter>
      <ProductList products={products} />
    </MemoryRouter>
  );

  expect(screen.getByText(/Vanilla Bean/i)).toBeInTheDocument();
  expect(screen.getByText(/House Blend/i)).toBeInTheDocument();
});