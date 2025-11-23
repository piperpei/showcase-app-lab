import { render, screen, fireEvent } from '@testing-library/react';
import AddProductForm from '../pages/AddProductForm';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';

test('form submits with input values', () => {
  const addProduct = vi.fn();

  render(
    <MemoryRouter>
      <AddProductForm addProduct={addProduct} />
    </MemoryRouter>
  );

  fireEvent.change(screen.getByLabelText(/Name:/i), { target: { value: 'Test Coffee' } });
  fireEvent.change(screen.getByLabelText(/Description:/i), { target: { value: 'Test Description' } });
  fireEvent.change(screen.getByLabelText(/Origin:/i), { target: { value: 'Test Origin' } });
  fireEvent.change(screen.getByLabelText(/Price:/i), { target: { value: '9.99' } });

  fireEvent.click(screen.getByText(/Add Product/i));

  expect(addProduct).toHaveBeenCalledWith({
    name: 'Test Coffee',
    description: 'Test Description',
    origin: 'Test Origin',
    price: 9.99,
  });
});