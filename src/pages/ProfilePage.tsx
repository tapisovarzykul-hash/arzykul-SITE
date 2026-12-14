import React, { useState } from 'react';
import { ShieldCheck, User, Mail, LogOut, ArrowLeft, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { useFirebase } from '../context/FirebaseContext';
import { useLanguage, type Language } from '../context/LanguageContext';

interface ProfilePageProps {
  onGoHome: () => void;
  onGoAdmin: () => void;
  onGoLogin: () => void;
}

const COPY: Record<
  Language,
  {
    title: string;
    subtitle: string;
    emailLabel: string;
    roleLabel: string;
    verifyStatus: string;
    verifiedBadge: string;
    unverifiedBadge: string;
    sendVerifyBtn: string;
    verifySent: string;
    adminDashboardBtn: string;
    signOutBtn: string;
    backHome: string;
    guestNotice: string;
    loginBtn: string;
  }
> = {
  KG: {
    title: 'Колдонуучу профили',
    subtitle: 'Жеке маалыматтар жана аккаунт жөндөөлөрү',
    emailLabel: 'Электрондук почта',
    roleLabel: 'Аккаунт ролу',
    verifyStatus: 'Почтаны ырастоо',
    verifiedBadge: 'Ырасталды',
    unverifiedBadge: 'Ырастал элек',
    sendVerifyBtn: 'Ырастоо катын жөнөтүү',
    verifySent: 'Ырастоо каты жөнөтүлдү!',
    adminDashboardBtn: 'Админ панелге өтүү',
    signOutBtn: 'Чыгуу',
    backHome: 'Башкы бетке кайтуу',
    guestNotice: 'Сиз тутумга кирген жоксуз.',
    loginBtn: 'Кирүү',
  },
  RU: {
    title: 'Профиль пользователя',
    subtitle: 'Личные данные и настройки учётной записи',
    emailLabel: 'Электронная почта',
    roleLabel: 'Роль аккаунта',
    verifyStatus: 'Подтверждение почты',
    verifiedBadge: 'Подтверждено',
    unverifiedBadge: 'Не подтверждено',
    sendVerifyBtn: 'Отправить письмо подтверждения',
    verifySent: 'Письмо подтверждения отправлено!',
    adminDashboardBtn: 'Перейти в админ-панель',
    signOutBtn: 'Выйти',
    backHome: 'Вернуться на главную',
    guestNotice: 'Вы не вошли в систему.',
    loginBtn: 'Войти',
  },
  EN: {
    title: 'User Profile',
    subtitle: 'Personal information and account settings',
    emailLabel: 'Email Address',
    roleLabel: 'Account Role',
    verifyStatus: 'Email Verification',
    verifiedBadge: 'Verified',
    unverifiedBadge: 'Unverified',
    sendVerifyBtn: 'Send Verification Email',
    verifySent: 'Verification email sent!',
    adminDashboardBtn: 'Open Admin Dashboard',
    signOutBtn: 'Sign Out',
    backHome: 'Return to Home',
    guestNotice: 'You are not signed in.',
    loginBtn: 'Sign In',
  },
};

export default function ProfilePage({ onGoHome, onGoAdmin, onGoLogin }: ProfilePageProps) {
  const { language } = useLanguage();
  const c = COPY[language];
  const { user, profile, isAdmin, signOutUser, verifyEmail, authLoading } = useFirebase();
  const [sentNotice, setSentNotice] = useState(false);

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="rounded-2xl royal-glass p-7 space-y-4">
          <User className="w-12 h-12 text-[#8D6B2B] dark:text-[#E0C58C] mx-auto" />
          <h1 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
            {c.title}
          </h1>
          <p className="text-sm text-[#645952] dark:text-[#A99F94]">
            {c.guestNotice}
          </p>
          <button
            type="button"
            onClick={onGoLogin}
            className="royal-glass-btn-gold px-5 py-2.5 rounded-lg text-sm font-semibold cursor-pointer inline-block"
          >
            {c.loginBtn}
          </button>
        </div>
      </div>
    );
  }

  const handleVerify = async () => {
    const ok = await verifyEmail();
    if (ok) {
      setSentNotice(true);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-12 w-full">
      <div className="rounded-2xl royal-glass p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#8D6B2B]/20 dark:border-[#C5A15B]/15">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#645952] dark:text-[#A99F94] hover:text-[#8D6B2B] dark:hover:text-[#E0C58C] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{c.backHome}</span>
          </button>
          <button
            type="button"
            disabled={authLoading}
            onClick={() => void signOutUser()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-500/10 text-red-700 dark:text-red-300 border border-red-500/20 hover:bg-red-500/20 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{c.signOutBtn}</span>
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#C5A15B]/20 border border-[#C5A15B]/40 flex items-center justify-center text-[#8D6B2B] dark:text-[#E0C58C] font-serif text-2xl font-bold">
            {profile?.displayName?.slice(0, 1).toUpperCase() || user.email?.slice(0, 1).toUpperCase() || 'U'}
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
              {profile?.displayName || user.displayName || 'Колдонуучу'}
            </h1>
            <p className="text-xs text-[#645952] dark:text-[#A99F94] mt-0.5">
              UID: {user.uid}
            </p>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <div className="p-4 rounded-xl bg-[#FFFDF9]/60 dark:bg-[#211B1D]/60 border border-[#8D6B2B]/15 dark:border-[#C5A15B]/15 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#8D6B2B]" />
              <div>
                <span className="block text-xs font-semibold text-[#645952] dark:text-[#A99F94]">
                  {c.emailLabel}
                </span>
                <span className="text-sm font-medium text-[#241B19] dark:text-[#E8DDC8]">
                  {user.email}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              {user.emailVerified ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{c.verifiedBadge}</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{c.unverifiedBadge}</span>
                </span>
              )}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#FFFDF9]/60 dark:bg-[#211B1D]/60 border border-[#8D6B2B]/15 dark:border-[#C5A15B]/15 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-4 h-4 text-[#8D6B2B]" />
              <div>
                <span className="block text-xs font-semibold text-[#645952] dark:text-[#A99F94]">
                  {c.roleLabel}
                </span>
                <span className="text-sm font-medium text-[#241B19] dark:text-[#E8DDC8] capitalize">
                  {profile?.role || (isAdmin ? 'admin' : 'user')}
                </span>
              </div>
            </div>
            {isAdmin && (
              <button
                type="button"
                onClick={onGoAdmin}
                className="royal-glass-btn-gold px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
              >
                {c.adminDashboardBtn}
              </button>
            )}
          </div>
        </div>

        {!user.emailVerified && (
          <div className="p-4 rounded-xl bg-[#C5A15B]/10 border border-[#C5A15B]/30 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-[#241B19] dark:text-[#E8DDC8]">
              {sentNotice ? c.verifySent : 'Электрондук почтаңызды ырастоо үчүн төмөнкү топчуну басыңыз.'}
            </p>
            <button
              type="button"
              disabled={sentNotice}
              onClick={handleVerify}
              className="royal-glass-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer disabled:opacity-60"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{c.sendVerifyBtn}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
