import React, { useState } from 'react';
import { ShieldCheck, Mail, Lock, User, ArrowLeft, UserPlus, AlertCircle } from 'lucide-react';
import { useFirebase } from '../context/FirebaseContext';
import { useLanguage, type Language } from '../context/LanguageContext';

interface RegisterPageProps {
  onGoHome: () => void;
  onGoLogin: () => void;
  onGoProfile: () => void;
}

const COPY: Record<
  Language,
  {
    title: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    passLabel: string;
    registerBtn: string;
    hasAccount: string;
    loginLink: string;
    backHome: string;
    successMsg: string;
  }
> = {
  KG: {
    title: 'Каттоо',
    subtitle: 'History KG порталында жаңы аккаунт түзүңүз',
    nameLabel: 'Аты-жөнүңүз',
    emailLabel: 'Электрондук почта',
    passLabel: 'Сыр сөз (пароль)',
    registerBtn: 'Катталуу',
    hasAccount: 'Аккаунтуңуз барбы?',
    loginLink: 'Кирүү',
    backHome: 'Башкы бетке кайтуу',
    successMsg: 'Ийгиликтүү катталдыңыз! Почтаңызды текшериңиз.',
  },
  RU: {
    title: 'Регистрация',
    subtitle: 'Создайте новый аккаунт на портале History KG',
    nameLabel: 'Ваше имя',
    emailLabel: 'Электронная почта',
    passLabel: 'Пароль',
    registerBtn: 'Зарегистрироваться',
    hasAccount: 'Уже есть аккаунт?',
    loginLink: 'Войти',
    backHome: 'Вернуться на главную',
    successMsg: 'Успешная регистрация! Проверьте вашу почту.',
  },
  EN: {
    title: 'Create Account',
    subtitle: 'Register a new account on History KG portal',
    nameLabel: 'Full Name',
    emailLabel: 'Email Address',
    passLabel: 'Password',
    registerBtn: 'Register',
    hasAccount: 'Already have an account?',
    loginLink: 'Sign In',
    backHome: 'Return to Home',
    successMsg: 'Registered successfully! Please verify your email.',
  },
};

export default function RegisterPage({ onGoHome, onGoLogin, onGoProfile }: RegisterPageProps) {
  const { language } = useLanguage();
  const c = COPY[language];
  const { signUpWithEmail, signInWithGoogle, authLoading, authError, clearAuthError } = useFirebase();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    clearAuthError();
    setNotice(null);
    const ok = await signUpWithEmail(email, password, name);
    if (ok) {
      setNotice(c.successMsg);
      setTimeout(() => onGoProfile(), 800);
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
              </div>
            )}
          </div>
        )}

        {notice && (
          <div className="px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm">
            {notice}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#645952] dark:text-[#A99F94] mb-1">
              {c.nameLabel}
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#645952] absolute left-3 top-2.5" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Атыңыз"
                className="w-full pl-9 pr-3 py-2 rounded-lg text-sm bg-[#FFFDF9] dark:bg-[#211B1D] text-[#241B19] dark:text-[#E8DDC8] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/22 focus:outline-none focus:ring-2 focus:ring-[#C5A15B]"
              />
            </div>
          </div>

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
            <label className="block text-xs font-semibold text-[#645952] dark:text-[#A99F94] mb-1">
              {c.passLabel}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#645952] absolute left-3 top-2.5" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="•••••••• (минималдуу 6 белги)"
                className="w-full pl-9 pr-3 py-2 rounded-lg text-sm bg-[#FFFDF9] dark:bg-[#211B1D] text-[#241B19] dark:text-[#E8DDC8] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/22 focus:outline-none focus:ring-2 focus:ring-[#C5A15B]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={authLoading}
            className="w-full royal-glass-btn-gold py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            <UserPlus className="w-4 h-4" />
            <span>{c.registerBtn}</span>
          </button>
        </form>

        <div className="text-center pt-2 text-xs text-[#645952] dark:text-[#A99F94]">
          {c.hasAccount}{' '}
          <button
            type="button"
            onClick={onGoLogin}
            className="font-semibold text-[#8D6B2B] dark:text-[#E0C58C] hover:underline cursor-pointer ml-1"
          >
            {c.loginLink}
          </button>
        </div>
      </div>
    </div>
  );
}
