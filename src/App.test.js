import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('shows the palette and applies a chosen color', () => {
  const { container } = render(<App />);
  fireEvent.click(screen.getByText('Show Color Palette'));
  expect(container.querySelectorAll('.square')).toHaveLength(16);
  fireEvent.click(container.querySelector('#color4'));
  expect(container.querySelector('#main1').style.backgroundColor).toBe('rgb(254, 0, 0)');
});
