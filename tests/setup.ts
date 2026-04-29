import '@testing-library/jest-dom';
import { vi, beforeEach } from 'vitest';

vi.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: vi.fn(),
      replace: vi.fn(),
      refresh: vi.fn(),
    };
  },
}));

beforeEach(() => {
  localStorage.clear();
});
