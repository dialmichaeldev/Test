import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { VoteButton } from '@/components/VoteButton';

function renderWithClient(ui: React.ReactElement) {
  const client = new QueryClient();
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe('VoteButton basic render', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders a Vote button', () => {
    renderWithClient(<VoteButton contestantId="c1" />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });
});


