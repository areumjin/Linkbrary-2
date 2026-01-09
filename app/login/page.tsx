'use client';

import { useState, useEffect, Suspense } from 'react';
import dynamic from 'next/dynamic';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ROUTES, ERROR_MESSAGES, VALIDATION } from '@/lib/constants';
import { useAuth } from '@/hooks/useAuth';
import { isValidEmail, isValidPassword } from '@/lib/utils';
import Logo from '@/components/common/Logo';
import Input from '@/components/ui/Input';
import CTAButton from '@/components/ui/CTAButton';
// KakaoLoginButton은 클라이언트에서만 렌더링 (Hydration 오류 방지)
const KakaoLoginButton = dynamic(() => import('@/components/auth/KakaoLoginButton'), {
  ssr: false,
});

function LoginPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();
  const redirectTo = searchParams?.get('redirect') || ROUTES.HOME;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [emailState, setEmailState] = useState<'default' | 'active' | 'error'>('default');
  const [passwordState, setPasswordState] = useState<'default' | 'active' | 'error'>('default');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = () => {
    if (email && !isValidEmail(email)) {
      setEmailError(ERROR_MESSAGES.EMAIL_FORMAT);
      setEmailState('error');
      return false;
    }
    // 값이 없거나 유효한 경우 에러 초기화
    if (!email || isValidEmail(email)) {
      setEmailError('');
      setEmailState(email ? 'active' : 'default');
    }
    return true;
  };

  const validatePassword = () => {
    if (password && !isValidPassword(password, VALIDATION.MIN_PASSWORD_LENGTH)) {
      setPasswordError(ERROR_MESSAGES.PASSWORD_MIN_LENGTH);
      setPasswordState('error');
      return false;
    }
    // 값이 없거나 유효한 경우 에러 초기화
    if (!password || isValidPassword(password, VALIDATION.MIN_PASSWORD_LENGTH)) {
      setPasswordError('');
      setPasswordState(password ? 'active' : 'default');
    }
    return true;
  };

  const handleEmailBlur = () => {
    // focus out 시 항상 검증 (값이 없어도 에러 초기화)
    validateEmail();
  };

  const handlePasswordBlur = () => {
    // focus out 시 항상 검증 (값이 없어도 에러 초기화)
    validatePassword();
  };

  const handleEmailFocus = () => {
    setEmailState('active');
  };

  const handlePasswordFocus = () => {
    setPasswordState('active');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // 검증
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();

    if (!isEmailValid || !isPasswordValid) {
      setIsSubmitting(false);
      return;
    }

    // 로그인 시도
    const result = await login(email, password);
    
    if (!result.success) {
      // 에러 메시지 표시
      const errorMsg = result.error || ERROR_MESSAGES.PASSWORD_MISMATCH;
      console.error('Login error:', result.error);
      alert(errorMsg);
      setIsSubmitting(false);
      return;
    }

    // 성공 시 redirect 파라미터에 따라 이동
    // 링크 추가하기 버튼을 통해 온 경우: /share로 이동
    // 직접 로그인 페이지로 온 경우: /로 이동
    router.push(redirectTo);
  };

  return (
    <div className="min-h-screen bg-[#F0F6FF] flex items-center justify-center">
      {/* Frame 2608817 - 메인 컨테이너 */}
      <div className="flex flex-col items-center gap-8 w-full max-w-[325px] md:max-w-[400px] px-4">
        {/* Frame 2608814 - 로고 및 회원가입 링크 */}
        <div className="flex flex-col items-center gap-[30px] w-full">
          {/* Frame 2608812 - 로고 및 회원가입 텍스트 */}
          <div className="flex flex-col items-center gap-4 w-full">
            {/* 로고 */}
            <Logo width={211} height={38} />
            
            {/* 회원가입 링크 - Frame 2608811 */}
            <div className="flex flex-row items-start gap-2 w-[218px]">
              <span className="text-[16px] leading-[24px] font-normal text-black flex-none" style={{ fontFamily: 'Pretendard', width: '123px', height: '24px' }}>
                회원이 아니신가요?
              </span>
              <Link href={ROUTES.SIGNUP} className="flex flex-col items-start flex-none" style={{ width: '87px', height: '20px' }}>
                <span className="text-[16px] leading-[19px] font-semibold text-[#6D6AFE] flex-none" style={{ fontFamily: 'Pretendard', width: '87px', height: '19px' }}>
                  회원 가입하기
                </span>
                <div className="w-full h-[1px] bg-[#6D6AFE] flex-none" style={{ width: '87px' }} />
              </Link>
            </div>
          </div>

          {/* Frame 1134 - 입력 필드 */}
          <div className="flex flex-col items-start gap-6 w-full">
            {/* Frame 1132 - 이메일 입력 */}
            <div className="flex flex-col items-start gap-3 w-full">
              <label className="text-[14px] leading-[17px] font-normal text-black" style={{ fontFamily: 'Pretendard' }}>
                이메일
              </label>
              <div className="w-full">
                <Input
                  type="email"
                  placeholder="이메일을 입력해주세요"
                  value={email}
                  onChange={(value) => {
                    setEmail(value);
                    if (emailError) {
                      validateEmail();
                    }
                  }}
                  onFocus={handleEmailFocus}
                  onBlur={handleEmailBlur}
                  state={emailState}
                  errorMessage={emailError}
                  className="w-full max-w-[325px] md:max-w-[400px]"
                />
              </div>
            </div>

            {/* Frame 1133 - 비밀번호 입력 */}
            <div className="flex flex-col items-start gap-3 w-full">
              <label className="text-[14px] leading-[17px] font-normal text-black" style={{ fontFamily: 'Pretendard' }}>
                비밀번호
              </label>
              <div className="w-full">
                <Input
                  type="password"
                  placeholder="비밀번호를 입력해주세요"
                  value={password}
                  onChange={(value) => {
                    setPassword(value);
                    if (passwordError) {
                      validatePassword();
                    }
                  }}
                  onFocus={handlePasswordFocus}
                  onBlur={handlePasswordBlur}
                  state={passwordState}
                  showIcon={true}
                  errorMessage={passwordError}
                  className="w-full max-w-[325px] md:max-w-[400px]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Frame 2608813 - 로그인 버튼 및 소셜 로그인 */}
        <div className="flex flex-col items-center gap-4 w-full">
          {/* CTA 버튼 - 로그인 */}
          <CTAButton
            size="lg"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full max-w-[325px] md:max-w-[400px]"
          >
            로그인
          </CTAButton>

          {/* Frame 1137 - 소셜 로그인 */}
          <div className="box-border flex flex-row justify-between items-center w-full max-w-[325px] md:max-w-[400px] bg-[#E7EFFB] border border-[#CCD5E3] rounded-lg" style={{ paddingTop: '12px', paddingBottom: '12px', paddingLeft: '24px', paddingRight: '24px', height: '66px', gap: '15px' }}>
            <span className="text-[14px] leading-[17px] font-normal text-[#373740] flex-none" style={{ fontFamily: 'Pretendard', width: '65px', height: '17px' }}>
              소셜 로그인
            </span>
            <div className="flex flex-row items-start gap-4 flex-none" style={{ width: '100px', height: '42px' }}>
              {/* 구글 로그인 버튼 - Component 2 */}
              <button
                onClick={async () => {
                  // TODO: 구글 로그인 구현
                  // 구글 로그인 후 redirectTo에 따라 이동 (요구사항 8번)
                  alert('구글 로그인 기능은 준비 중입니다.');
                  // 구현 시: router.push(redirectTo);
                }}
                className="w-[42px] h-[42px] flex items-center justify-center hover:opacity-90 transition-opacity flex-none"
              >
                {/* 구글 아이콘 */}
                <img 
                  src="/google.png" 
                  alt="구글 로그인" 
                  className="w-[42px] h-[42px]"
                />
              </button>

              {/* 카카오 로그인 버튼 */}
              <KakaoLoginButton 
                redirectUri={typeof window !== 'undefined' ? `${window.location.origin}${ROUTES.LOGIN}` : `${ROUTES.LOGIN}`} 
                redirectTo={redirectTo}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginPageContent />
    </Suspense>
  );
}
