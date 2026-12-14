import React, { useEffect } from 'react';
import { X, MapPin, Glasses, UserRound, LogOut, ShieldCheck } from 'lucide-react';
import { Language, UI_COPY } from '../data/homepageData';
import { useFirebase } from '../context/FirebaseContext';
import HeritageImage from './common/HeritageImage';

export type ModalState =
  | { type: 'none' }
  | {
      type: 'info';
      title: string;
      subtitle?: string;
      description: string;
      image?: string;
      badge?: string;
    }
  | { type: 'tour' }
  | { type: 'login' };

interface PreviewModalProps {
  modal: ModalState;
  language: Language;
  onClose: () => void;
  onOpenAdmin?: () => void;
}

export default function PreviewModal({
  modal,
  language,
  onClose,
  onOpenAdmin,
}: PreviewModalProps) {
  const copy = UI_COPY[language];
  const {
    user,
    profile,
    isAdmin,
    authLoading,
    authError,
    signInWithGoogle,
    signOutUser,
    clearAuthError,
  } = useFirebase();

  useEffect(() => {
    if (modal.type === 'none') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal.type, onClose]);

  useEffect(() => {
    if (modal.type === 'login') {
      clearAuthError();
    }
  }, [modal.type, clearAuthError]);

  if (modal.type === 'none') return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[90dvh] overflow-y-auto chat-scroll rounded-2xl bg-[#FFFDF9] dark:bg-[#211B1D] border border-[#8D6B2B]/30 dark:border-[#C5A15B]/35 shadow-2xl text-[#241B19] dark:text-[#E8DDC8]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.close}
          className="sticky sm:absolute top-3.5 right-3.5 ml-auto mr-3.5 mt-3.5 sm:m-0 z-10 w-9 h-9 sm:w-8 sm:h-8 rounded-xl bg-[#151416]/75 hover:bg-[#641D29] border border-[#C5A15B]/35 text-[#E8DDC8] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {modal.type === 'info' && (
          <div>
            {modal.image && (
              <div className="h-52 w-full overflow-hidden bg-[#151416]">
                <HeritageImage
                  src={modal.image}
                  alt={modal.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="p-6">
              {modal.badge && (
                <div className="text-xs font-mono uppercase tracking-wider font-semibold text-[#8D6B2B] dark:text-[#C5A15B] mb-1">
                  {modal.badge}
                </div>
              )}
              <h3 className="font-serif text-2xl font-bold">{modal.title}</h3>
              {modal.subtitle && (
                <div className="mt-1 flex items-center gap-1.5 text-xs text-[#645952] dark:text-[#A99F94]">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A15B]" />
                  <span>{modal.subtitle}</span>
                </div>
              )}
              <p className="mt-3 text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
                {modal.description}
              </p>
              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="royal-glass-btn-gold px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  {copy.close}
                </button>
              </div>
            </div>
          </div>
        )}

        {modal.type === 'tour' && (
          <div className="p-6">
            <div className="w-12 h-12 rounded-xl bg-[#641D29]/15 dark:bg-[#641D29]/55 border border-[#C5A15B]/35 text-[#8D6B2B] dark:text-[#E0C58C] flex items-center justify-center mb-4">
              <Glasses className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold">{copy.tourStageTitle}</h3>
            <p className="mt-2.5 text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
              {copy.tourStageBody}
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="royal-glass-btn-gold px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
              >
                {copy.close}
              </button>
            </div>
          </div>
        )}

        {modal.type === 'login' && (() => {
          const authCopy =
            language === 'RU'
              ? {
                  accountTitle: 'Личный кабинет',
                  loginTitle: 'Вход на портал',
                  accountSub: 'Ваш аккаунт Firebase подключён.',
                  loginSub: 'Быстрый и безопасный вход через аккаунт Google.',
                  profileAlt: 'Профиль',
                  userFallback: 'Пользователь',
                  adminRole: 'Администратор',
                  userRole: 'Пользователь',
                  openAdmin: 'Перейти в админ-панель',
                  logout: 'Выйти',
                  loginDesc:
                    'Войдите через аккаунт Google для управления историческими материалами и доступа к функциям администратора.',
                  signingIn: 'Вход...',
                  googleLogin: 'Войти через Google',
                }
              : language === 'EN'
                ? {
                    accountTitle: 'Personal Account',
                    loginTitle: 'Portal Sign In',
                    accountSub: 'Your Firebase account is connected.',
                    loginSub: 'Sign in quickly and securely with your Google account.',
                    profileAlt: 'Profile',
                    userFallback: 'User',
                    adminRole: 'Administrator',
                    userRole: 'Member',
                    openAdmin: 'Open Admin Panel',
                    logout: 'Sign Out',
                    loginDesc:
                      'Sign in with your Google account to manage historical records and unlock administrator capabilities.',
                    signingIn: 'Signing in...',
                    googleLogin: 'Sign in with Google',
                  }
                : {
                    accountTitle: 'Жеке кабинет',
                    loginTitle: 'Порталга кирүү',
                    accountSub: 'Firebase аккаунтуңуз туташтырылды.',
                    loginSub: 'Google аккаунту аркылуу тез жана коопсуз кириңиз.',
                    profileAlt: 'Профиль',
                    userFallback: 'Колдонуучу',
                    adminRole: 'Администратор',
                    userRole: 'Колдонуучу',
                    openAdmin: 'Админ панелге өтүү',
                    logout: 'Чыгуу',
                    loginDesc:
                      'Тарыхый материалдарды башкаруу жана администратордук мүмкүнчүлүктөрдү ачуу үчүн Google аккаунтуңуз менен кириңиз.',
                    signingIn: 'Кирүүдө...',
                    googleLogin: 'Google менен кирүү',
                  };

          return (
          <div className="p-6 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#641D29] border border-[#C5A15B]/45 text-[#E0C58C] flex items-center justify-center shrink-0">
                <UserRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold">
                  {user ? authCopy.accountTitle : authCopy.loginTitle}
                </h3>
                <p className="text-xs text-[#645952] dark:text-[#A99F94]">
                  {user ? authCopy.accountSub : authCopy.loginSub}
                </p>
              </div>
            </div>

            {user ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#F6F1E7] dark:bg-[#151416] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/25">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName ?? authCopy.profileAlt}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-full object-cover border border-[#C5A15B]/40 shrink-0"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-[#641D29]/25 text-[#E0C58C] flex items-center justify-center font-bold shrink-0">
                      {(user.displayName || user.email || 'K')[0].toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-sm truncate">
                      {profile?.displayName || user.displayName || authCopy.userFallback}
                    </div>
                    <div className="text-xs text-[#645952] dark:text-[#A99F94] truncate">
                      {user.email}
                    </div>
                    <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#641D29] dark:text-[#E0C58C]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C5A15B]" />
                      <span>{isAdmin ? authCopy.adminRole : authCopy.userRole}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2.5">
                  {isAdmin && onOpenAdmin && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenAdmin();
                      }}
                      className="royal-glass-btn-gold inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>{authCopy.openAdmin}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={authLoading}
                    onClick={async () => {
                      await signOutUser();
                      onClose();
                    }}
                    className="royal-glass-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-60"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{authCopy.logout}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
                  {authCopy.loginDesc}
                </p>

                {authError && (
                  <div className="p-3 rounded-xl bg-[#641D29]/20 border border-[#C5A15B]/35 text-xs text-rose-600 dark:text-rose-200">
                    {authError}
                  </div>
                )}

                <div className="pt-1 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      window.location.hash = '#/login';
                    }}
                    className="text-xs text-[#8D6B2B] dark:text-[#E0C58C] hover:underline cursor-pointer"
                  >
                    {language === 'RU'
                      ? 'Вход по email и паролю →'
                      : language === 'EN'
                      ? 'Sign in with email & password →'
                      : 'Почта жана сыр сөз менен кирүү →'}
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2.5 rounded-xl text-xs font-medium text-[#645952] dark:text-[#A99F94] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                    >
                      {copy.close}
                    </button>
                    <button
                      type="button"
                      disabled={authLoading}
                      onClick={async () => {
                        const ok = await signInWithGoogle();
                        if (ok) onClose();
                      }}
                      className="royal-glass-btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer disabled:opacity-60 transition-colors"
                    >
                      <UserRound className="w-4 h-4 text-[#E0C58C]" />
                      <span>{authLoading ? authCopy.signingIn : authCopy.googleLogin}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          );
        })()}
      </div>
    </div>
  );
}
