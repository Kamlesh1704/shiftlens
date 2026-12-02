import { Component, type ReactNode } from 'react';
import { Button } from '../button/index.ts';
import { ErrorState } from '../error-state/index.ts';

export interface ErrorBoundaryProps {
  readonly children: ReactNode;
}

interface ErrorBoundaryState {
  readonly hasError: boolean;
}

/** Catches render errors so one broken feature never blanks the whole page. */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  private readonly reset = (): void => {
    this.setState({ hasError: false });
  };

  override render(): ReactNode {
    if (!this.state.hasError) return this.props.children;
    return (
      <ErrorState
        title="This page hit a problem"
        description="Nothing was lost. You can try again or head back to the home page."
        onRetry={this.reset}
      >
        <Button asChild variant="ghost">
          <a href="/">Go home</a>
        </Button>
      </ErrorState>
    );
  }
}
