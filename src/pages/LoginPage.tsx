import React, { useState } from 'react';
import { ShieldCheck, Mail, Lock, ArrowLeft, LogIn, AlertCircle } from 'lucide-react';
import { useFirebase } from '../context/FirebaseContext';
import { useLanguage, type Language } from '../context/LanguageContext';

interface LoginPageProps {
  onGoHome: () => void;
  onGoRegister: () => void;
  onGoProfile: () => void;
}

const COPY: Record<
  Language,
  {
    title: string;
    subtitle: string;
    emailLabel: string;
    passLabel: string;
    loginBtn: string;
    googleBtn: string;
    forgotBtn: string;
    noAccount: string;
    registerLink: string;
    backHome: string;
    successMsg: string;
    resetSent: string;
  }
> = {
  KG: {
    title: 'Системага кирүү',
    subtitle: 'History KG жеке кабинетиңизге же админ панелге кириңиз',
    emailLabel: 'Электрондук почта',
    passLabel: 'Сыр сөз (пароль)',
    loginBtn: 'Кирүү',
    googleBtn: 'Google менен кирүү',
    forgotBtn: 'Сыр сөздү унуттуңузбу?',
    noAccount: 'Аккаунтуңуз жокпу?',
    registerLink: 'Катталуу',
    backHome: 'Башкы бетке кайтуу',
    successMsg: 'Ийгиликтүү кирдиңиз!',
    resetSent: 'Сыр сөздү калыбына келтирүү шилтемеси почтаңызга жөнөтүлдү.',
  },
  RU: {
    title: 'Вход в систему',
    subtitle: 'Войдите в личный кабинет History KG или админ-панель',
    emailLabel: 'Электронная почта',
    passLabel: 'Пароль',
    loginBtn: 'Войти',
    googleBtn: 'Войти через Google',
    forgotBtn: 'Забыли пароль?',
    noAccount: 'Нет аккаунта?',
    registerLink: 'Зарегистрироваться',
    backHome: 'Вернуться на главную',
    successMsg: 'Успешный вход!',
    resetSent: 'Ссылка для восстановления пароля отправлена на почту.',
  },
  EN: {
    title: 'Sign In',
    subtitle: 'Access your History KG account or admin dashboard',
    emailLabel: 'Email Address',
    passLabel: 'Password',
    loginBtn: 'Sign In',
    googleBtn: 'Sign in with Google',
    forgotBtn: 'Forgot Password?',
    noAccount: "Don't have an account?",
    registerLink: 'Register',
    backHome: 'Return to Home',
    successMsg: 'Signed in successfully!',
    resetSent: 'Password reset link sent to your email.',
  },
};

export default function LoginPage({ onGoHome, onGoRegister, onGoProfile }: LoginPageProps) {
  const { language } = useLanguage();
  const c = COPY[language];
  const { signInWithEmail, signInWithGoogle, resetPassword, authLoading, authError, clearAuthError } = useFirebase();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    clearAuthError();
    setNotice(null);
    const ok = await signInWithEmail(email, password);
    if (ok) {
      setNotice(c.successMsg);
      setTimeout(() => onGoProfile(), 600);
    }
  };

  const handleGoogle = async () => {
    clearAuthError();
    setNotice(null);
    const ok = await signInWithGoogle();
    if (ok) {
      setNotice(c.successMsg);
      setTimeout(() => onGoProfile(), 600);
    }
  };

  const handleForgot = async () => {
    if (!email.trim()) {
      alert(language === 'RU' ? 'Введите email для сброса пароля.' : language === 'EN' ? 'Enter email to reset password.' : 'Сыр сөздү калыбына келтирүү үчүн почтаңызды жазыңыз.');
      return;
    }
    const ok = await resetPassword(email.trim());
    if (ok) {
      setNotice(c.resetSent);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 w-full">
      <div className="rounded-2xl royal-glass p-7 sm:p-8 space-y-6">
        <div>
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#645952] dark:text-[#A99F94] hover:text-[#8D6B2B] dark:hover:text-[#E0C58C] mb-4 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{c.backHome}</span>
          </button>
          <div className="w-12 h-12 rounded-xl bg-[#641D29]/15 dark:bg-[#C5A15B]/15 text-[#641D29] dark:text-[#E0C58C] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/30 flex items-center justify-center mb-3">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
            {c.title}
          </h1>
          <p className="mt-1 text-sm text-[#645952] dark:text-[#A99F94]">
            {c.subtitle}
          </p>
        </div>

        {authError && (
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs sm:text-sm space-y-3">
            <div className="flex items-start gap-2 text-amber-800 dark:text-amber-200 font-semibold leading-relaxed">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
            {authError.includes('operation-not-allowed') && (
              <div className="pt-2 border-t border-amber-500/20 text-[#241B19] dark:text-[#E8DDC8] space-y-2">
                <p className="font-medium text-xs">
                  {language === 'RU'
                    ? '💡 Решение в 1 клик прямо сейчас:'
                    : language === 'EN'
                    ? '💡 1-Click Solution right now:'
                    : '💡 1 чыкылдатуу менен дароо кирүү:'}
                </p>
                <button
                  type="button"
                  disabled={authLoading}
                  onClick={handleGoogle}
                  className="w-full royal-glass-btn-gold py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <span>{language === 'RU' ? '👉 Войти через Google (Аккаунт tapisovarzykul@gmail.com)' : language === 'EN' ? '👉 Sign in with Google (tapisovarzykul@gmail.com)' : '👉 Google менен дароо кирүү'}</span>
                </button>
                <div className="text-[11px] text-[#645952] dark:text-[#A99F94] leading-relaxed pt-1">
                  {language === 'RU'
                    ? 'Примечание: Для входа по логину и паролю перейдите в Firebase Console -> Authentication -> Sign-in method -> Email/Password и включите его.'
                    : language === 'EN'
                    ? 'Note: To enable Email/Password, go to Firebase Console -> Authentication -> Sign-in method -> Email/Password and enable it.'
                    : 'Эскертүү: Логин жана сыр сөз менен кирүү үчүн Firebase Console -> Authentication -> Sign-in method -> Email/Password күйгүзүңүз.'}
                </div>
              </div>
            )}
          </div>
        )}

        {notice && (
          <div className="px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm">
            {notice}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#645952] dark:text-[#A99F94] mb-1">
              {c.emailLabel}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#645952] absolute left-3 top-2.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full pl-9 pr-3 py-2 rounded-lg text-sm bg-[#FFFDF9] dark:bg-[#211B1D] text-[#241B19] dark:text-[#E8DDC8] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/22 focus:outline-none focus:ring-2 focus:ring-[#C5A15B]"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-[#645952] dark:text-[#A99F94]">
                {c.passLabel}
              </label>
              <button
                type="button"
                onClick={handleForgot}
                className="text-xs text-[#8D6B2B] dark:text-[#E0C58C] hover:underline cursor-pointer"
              >
                {c.forgotBtn}
              </button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#645952] absolute left-3 top-2.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2 rounded-lg text-sm bg-[#FFFDF9] dark:bg-[#211B1D] text-[#241B19] dark:text-[#E8DDC8] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/22 focus:outline-none focus:ring-2 focus:ring-[#C5A15B]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={authLoading}
            className="w-full royal-glass-btn-gold py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            <LogIn className="w-4 h-4" />
            <span>{c.loginBtn}</span>
          </button>
        </form>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/20" />
          <span className="flex-shrink mx-4 text-xs text-[#645952] dark:text-[#A99F94]">OR</span>
          <div className="flex-grow border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/20" />
        </div>

        <button
          type="button"
          disabled={authLoading}
          onClick={handleGoogle}
          className="w-full royal-glass-btn py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
        >
          <span>{c.googleBtn}</span>
        </button>

        <div className="text-center pt-2 text-xs text-[#645952] dark:text-[#A99F94]">
          {c.noAccount}{' '}
          <button
            type="button"
            onClick={onGoRegister}
            className="font-semibold text-[#8D6B2B] dark:text-[#E0C58C] hover:underline cursor-pointer ml-1"
          >
            {c.registerLink}
          </button>
        </div>
      </div>
    </div>
  );
}
