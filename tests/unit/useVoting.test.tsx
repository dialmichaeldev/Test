import { renderHook, act } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useVoting } from '@/hooks/useVoting';

function wrapper({ children }: { children: React.ReactNode }) {
  const client = new QueryClient();
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

describe('useVoting cooldown basics', () => {
  beforeEach(() => {
    // Clean localStorage before each test
    localStorage.clear();
    // Mock Date.now for predictability
    jest.useFakeTimers();
    jest.setSystemTime(1_000_000);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('initially allows voting then disables during cooldown and re-enables after', () => {
    const { result } = renderHook(() => useVoting('c1'), { wrapper });

    expect(result.current.disabled).toBe(false);

    // Submit: since we did not mock the network, the mutation will fail. Instead,
    // directly simulate success path by setting storage and cooldown hooks.
    act(() => {
      // simulate a successful vote effect
      localStorage.setItem('agt:voted:c1', '1');
      localStorage.setItem('agt:lastVoteTs:c1', String(Date.now()));
    });

    // Advance a short time; hook interval is 200ms
    act(() => {
      jest.advanceTimersByTime(200);
    });

    // During cooldown should be disabled
    expect(result.current.disabled).toBe(true);

    // After cooldown (default 3000ms) should re-enable
    act(() => {
      jest.advanceTimersByTime(3000);
    });
    expect(result.current.disabled).toBe(false);
  });
});


