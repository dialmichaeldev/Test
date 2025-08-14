import { renderHook } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useVoteLimits } from '@/hooks/useVoteLimits';

const Wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const client = new QueryClient();
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
};

describe('useVoteLimits', () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('agt:totalVotes', '0');
  });

  it('exposes remaining when below max', () => {
    const { result } = renderHook(() => useVoteLimits(), { wrapper: Wrapper });
    expect(result.current.totalLimitReached).toBe(false);
    expect(result.current.remaining).toBeGreaterThan(0);
  });
});


