import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export default class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Белгисиз ката кетти.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      let friendlyMessage =
        'Маалыматтарды жүктөөдө же иштетүүдө ката кетти. Баракчаны жаңыртып көрүңүз.';
      try {
        const parsed = JSON.parse(this.state.errorMessage);
        if (parsed?.error) {
          if (String(parsed.error).includes('Quota exceeded')) {
            friendlyMessage =
              'Күнүмдүк маалымат базасынын чеги (Quota exceeded) ашты. Эртең кайра аракет кылып көрүңүз.';
          } else if (String(parsed.error).includes('Missing or insufficient permissions')) {
            friendlyMessage =
              'Бул аракетти аткарууга уруксатыңыз жетишсиз. Администратор аккаунту менен киргениңизди текшериңиз.';
          }
        }
      } catch {
        // Non-JSON runtime error
      }

      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#F6F1E7] dark:bg-[#151416] text-[#241B19] dark:text-[#E8DDC8]">
          <div className="max-w-md w-full rounded-2xl border border-[#8D6B2B]/25 dark:border-[#C5A15B]/30 bg-[#FFFDF9] dark:bg-[#211B1D] p-7 shadow-2xl text-center">
            <div className="w-12 h-12 rounded-xl bg-[#641D29]/15 dark:bg-[#641D29]/50 border border-[#C5A15B]/35 text-[#8D6B2B] dark:text-[#E0C58C] flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h1 className="font-serif text-2xl font-bold mb-2">Күтүлбөгөн ката</h1>
            <p className="text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed mb-6">
              {friendlyMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="royal-glass-btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Баракчаны жаңыртуу</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
