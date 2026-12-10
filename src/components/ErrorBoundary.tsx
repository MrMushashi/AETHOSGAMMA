import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  name?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`[${this.props.name || 'ErrorBoundary'}] crashed:`, error, info);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="flex flex-col items-center justify-center h-64 gap-4 bg-background-card border border-white/5 p-6 rounded-2xl">
          <p className="text-[10px] font-mono text-red-400 uppercase tracking-widest">
            MODULE_CRASH_DETECTED [{(this.props.name || '').toUpperCase()}]
          </p>
          <p className="text-[9px] font-mono text-white/20">
            {this.state.error?.message}
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, error: undefined })}
            className="text-[9px] font-mono text-accent uppercase hover:underline cursor-pointer"
          >
            ATTEMPT_RECOVERY →
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
