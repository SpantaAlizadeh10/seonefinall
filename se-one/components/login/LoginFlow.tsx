"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { useAuth } from "@/context/AuthContext";
import { ApiClientError } from "@/lib/api/client";

type Step = "welcome" | "credentials" | "otp-verify";
type AuthMode = "password" | "otp";

function GoogleDivider() {
  return (
    <div className="flex items-center gap-3 mt-5">
      <div className="flex-1 h-px bg-gray-200" />
      <button
        type="button"
        className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 hover:text-gray-700 transition-colors whitespace-nowrap"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
          <path
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
            fill="#4285F4"
          />
          <path
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            fill="#34A853"
          />
          <path
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            fill="#FBBC05"
          />
          <path
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            fill="#EA4335"
          />
        </svg>
        ورود/ثبت نام با گوگل
      </button>
      <div className="flex-1 h-px bg-gray-200" />
    </div>
  );
}

function PrimaryButton({
  children,
  onClick,
  variant = "gold",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "gold" | "sage";
}) {
  const base =
    "w-full py-3.5 rounded-2xl font-semibold text-base transition-all active:scale-[0.98]";
  const colors =
    variant === "gold"
      ? "bg-[#e9c46a] hover:bg-[#ddb85a] text-[#1a1a1a]"
      : "bg-[#769382] hover:bg-[#6a8579] text-white";

  return (
    <button type="button" onClick={onClick} className={`${base} ${colors}`}>
      {children}
    </button>
  );
}

function InputField({
  placeholder,
  type = "text",
  value,
  onChange,
  dir,
}: {
  placeholder: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  dir?: "ltr" | "rtl";
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      dir={dir}
      className="w-full bg-[#d9e8ed] rounded-2xl px-4 py-3.5 text-sm sm:text-base text-[#1a1a1a] outline-none focus:ring-2 focus:ring-[#1a3a6e]/20 transition-shadow"
    />
  );
}

function AuthTabs({
  mode,
  onChange,
}: {
  mode: AuthMode;
  onChange: (m: AuthMode) => void;
}) {
  return (
    <div className="flex items-center justify-center gap-6 mb-4">
      <button
        type="button"
        onClick={() => onChange("password")}
        className={`text-sm sm:text-base transition-colors ${
          mode === "password"
            ? "font-bold text-[#1a1a1a]"
            : "font-normal text-gray-400 hover:text-gray-600"
        }`}
      >
        استفاده از رمز
      </button>
      <button
        type="button"
        onClick={() => onChange("otp")}
        className={`text-sm sm:text-base transition-colors ${
          mode === "otp"
            ? "font-bold text-[#1a1a1a]"
            : "font-normal text-gray-400 hover:text-gray-600"
        }`}
      >
        کد یک بار مصرف
      </button>
    </div>
  );
}

function OtpInput({
  value,
  onChange,
}: {
  value: string[];
  onChange: (v: string[]) => void;
}) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, digit: string) => {
    if (!/^\d?$/.test(digit)) return;
    const next = [...value];
    next[index] = digit;
    onChange(next);
    if (digit && index < 3) refs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !value[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="flex items-center justify-center gap-3 sm:gap-4" dir="ltr">
      {value.map((digit, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          className="w-12 h-12 sm:w-14 sm:h-14 bg-white/80 border border-[#c5d5c5] rounded-xl text-center text-lg font-semibold text-[#1a1a1a] outline-none focus:ring-2 focus:ring-[#769382]/40 transition-shadow"
        />
      ))}
    </div>
  );
}

export default function LoginFlow() {
  const { login, requestOtp, verifyOtp } = useAuth();
  const [step, setStep] = useState<Step>("welcome");
  const [authMode, setAuthMode] = useState<AuthMode>("password");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [otpCode, setOtpCode] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleWelcomeContinue = () => {
    if (!identifier.trim()) return;
    setError(null);
    setStep("credentials");
  };

  const handleCredentialsContinue = async () => {
    if (authMode === "password") {
      if (!password.trim()) return;
      setLoading(true);
      setError(null);
      try {
        await login(identifier.trim(), password);
      } catch (err) {
        setError(
          err instanceof ApiClientError
            ? err.message
            : "خطا در ورود — دوباره تلاش کنید"
        );
      } finally {
        setLoading(false);
      }
    } else {
      setLoading(true);
      setError(null);
      try {
        await requestOtp(identifier.trim());
        setStep("otp-verify");
      } catch (err) {
        setError(
          err instanceof ApiClientError
            ? err.message
            : "خطا در ارسال کد — دوباره تلاش کنید"
        );
      } finally {
        setLoading(false);
      }
    }
  };

  const handleOtpLogin = async () => {
    if (otpCode.some((d) => !d)) return;
    setLoading(true);
    setError(null);
    try {
      await verifyOtp(identifier.trim(), otpCode.join(""));
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : "کد نامعتبر است — دوباره تلاش کنید"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setLoading(true);
    setError(null);
    try {
      await requestOtp(identifier.trim());
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "خطا در ارسال مجدد");
    } finally {
      setLoading(false);
    }
  };

  const errorBanner = error ? (
    <div className="mb-4 px-3 py-2 rounded-xl bg-red-50 border border-red-100 text-xs text-red-600">
      {error}
    </div>
  ) : null;

  if (step === "welcome") {
    return (
      <div className="flex-1 px-5 sm:px-6 py-4 flex flex-col">
        <h1 className="text-center text-base sm:text-lg font-bold text-[#1a1a1a] leading-relaxed mb-6">
          خوش آمدید! آماده ای یادگیری هستید؟
        </h1>

        <label className="text-sm font-medium text-[#1a1a1a] mb-2">
          شماره / ایمیل شما:
        </label>

        <div className="flex items-center bg-[#d9e8ed] rounded-2xl overflow-hidden">
          <div className="flex items-center gap-1.5 px-3 py-3.5 border-l border-[#c5dce3] shrink-0" dir="ltr">
            <span className="text-base">🇮🇷</span>
            <span className="text-sm font-medium text-[#1a1a1a]">+98</span>
          </div>
          <input
            type="text"
            placeholder="شماره تلفن / ایمیل"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            className="flex-1 bg-transparent px-3 py-3.5 text-sm sm:text-base text-[#1a1a1a] outline-none"
          />
        </div>

        {errorBanner}

        <div className="mt-6">
          <PrimaryButton onClick={handleWelcomeContinue}>ادامه</PrimaryButton>
        </div>

        <GoogleDivider />
      </div>
    );
  }

  if (step === "credentials") {
    return (
      <div className="flex-1 px-5 sm:px-6 py-4 flex flex-col">
        <h1 className="text-center text-sm sm:text-base font-bold text-[#1a1a1a] leading-relaxed mb-5">
          یک قدم تا رویاهات فاصله داری همین که شروع کردی کافیه!
        </h1>

        <AuthTabs mode={authMode} onChange={setAuthMode} />

        {authMode === "password" ? (
          <InputField
            placeholder="پسورد"
            type="password"
            value={password}
            onChange={setPassword}
          />
        ) : (
          <InputField
            placeholder="کد یک بار مصرف"
            value=""
            onChange={() => {}}
            dir="ltr"
          />
        )}

        {errorBanner}

        <div className="mt-6">
          <PrimaryButton onClick={handleCredentialsContinue}>
            {loading
              ? "لطفاً صبر کنید..."
              : authMode === "password"
                ? "ادامه"
                : "درخواست کد"}
          </PrimaryButton>
        </div>

        <GoogleDivider />
      </div>
    );
  }

  return (
    <div className="flex-1 px-5 sm:px-6 py-4 flex flex-col">
      <div
        className="rounded-2xl p-5 sm:p-6 mb-6"
        style={{
          background:
            "repeating-linear-gradient(135deg, #e8f0e8 0px, #e8f0e8 8px, #dfe9df 8px, #dfe9df 16px)",
        }}
      >
        <p className="text-center text-sm sm:text-base font-medium text-[#1a1a1a] mb-5">
          رمز ارسال شده را وارد کنید:
        </p>

        <OtpInput value={otpCode} onChange={setOtpCode} />

        <div className="flex items-center justify-between mt-4 text-xs sm:text-sm">
          <button
            type="button"
            onClick={() => setStep("welcome")}
            className="text-[#1a3a6e] hover:underline"
          >
            تغییر شماره...
          </button>
          <button
            type="button"
            onClick={handleResendOtp}
            disabled={loading}
            className="text-[#1a3a6e] hover:underline disabled:opacity-50"
          >
            ارسال مجدد کد
          </button>
        </div>
      </div>

      {errorBanner}

      <PrimaryButton variant="sage" onClick={handleOtpLogin}>
        {loading ? "در حال ورود..." : "ورود"}
      </PrimaryButton>
    </div>
  );
}
