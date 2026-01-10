'use client';

import { useState, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ROUTES, ERROR_MESSAGES, VALIDATION } from '@/lib/constants';
import { useAuth } from '@/hooks/useAuth';
import { isValidEmail, isValidPassword } from '@/lib/utils';
import Logo from '@/components/common/Logo';
import Input from '@/components/ui/Input';
import CTAButton from '@/components/ui/CTAButton';

function SignupPageContent() {
  const router = useRouter();
  const { signup } = useAuth();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [nameError, setNameError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [emailState, setEmailState] = useState<'default' | 'active' | 'error'>('default');
  const [nameState, setNameState] = useState<'default' | 'active' | 'error'>('default');
  const [passwordState, setPasswordState] = useState<'default' | 'active' | 'error'>('default');
  const [confirmPasswordState, setConfirmPasswordState] = useState<'default' | 'active' | 'error'>('error');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = () => {
    if (email && !isValidEmail(email)) {
      setEmailError(ERROR_MESSAGES.EMAIL_FORMAT);
      setEmailState('error');
      return false;
    }
    if (!email || isValidEmail(email)) {
      setEmailError('');
      setEmailState(email ? 'active' : 'default');
    }
    return true;
  };

  const validateName = () => {
    if (!name || name.trim().length === 0) {
      setNameError('이름을 입력해주세요.');
      setNameState('error');
      return false;
    }
    setNameError('');
    setNameState('active');
    return true;
  };

  const validatePassword = () => {
    if (password && !isValidPassword(password, VALIDATION.MIN_PASSWORD_LENGTH)) {
      setPasswordError(ERROR_MESSAGES.PASSWORD_MIN_LENGTH);
      setPasswordState('error');
      return false;
    }
    if (!password || isValidPassword(password, VALIDATION.MIN_PASSWORD_LENGTH)) {
      setPasswordError('');
      setPasswordState(password ? 'active' : 'default');
    }
    return true;
  };

  const validateConfirmPassword = () => {
    if (confirmPassword && password !== confirmPassword) {
      setConfirmPasswordError('비밀번호가 일치하지 않습니다.');
      setConfirmPasswordState('error');
      return false;
    }
    if (!confirmPassword || password === confirmPassword) {
      setConfirmPasswordError('');
      setConfirmPasswordState(confirmPassword ? 'active' : 'default');
    }
    return true;
  };

  const handleEmailBlur = () => {
    validateEmail();
  };

  const handleNameBlur = () => {
    validateName();
  };

  const handlePasswordBlur = () => {
    validatePassword();
    if (confirmPassword) {
      validateConfirmPassword();
    }
  };

  const handleConfirmPasswordBlur = () => {
    validateConfirmPassword();
  };

  const handleEmailFocus = () => {
    setEmailState('active');
  };

  const handleNameFocus = () => {
    setNameState('active');
  };

  const handlePasswordFocus = () => {
    setPasswordState('active');
  };

  const handleConfirmPasswordFocus = () => {
    setConfirmPasswordState('active');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const isEmailValid = validateEmail();
    const isNameValid = validateName();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();

    if (!isEmailValid || !isNameValid || !isPasswordValid || !isConfirmPasswordValid) {
      setIsSubmitting(false);
      return;
    }

    // name이 공백만 있는 경우 trim 처리
    const trimmedName = name.trim();
    
    if (!trimmedName) {
      setNameError('이름을 입력해주세요.');
      setNameState('error');
      setIsSubmitting(false);
      return;
    }
    
    const result = await signup(email, password, trimmedName);
    
    if (!result.success) {
      // 더 자세한 에러 메시지 표시
      const errorMsg = result.error || '회원가입에 실패했습니다.';
      
      // 이메일 중복 에러인 경우 이메일 필드에 에러 표시
      if (errorMsg.includes('이미 가입된 이메일') || errorMsg.includes('이메일')) {
        setEmailError('이미 가입된 이메일입니다.');
        setEmailState('error');
      } else {
        // 기타 에러는 alert로 표시
        alert(errorMsg);
      }
      
      setIsSubmitting(false);
      return;
    }

    // 회원가입 성공 시 로그인 화면으로 이동
    console.log('회원가입 성공, 로그인 화면으로 이동합니다.');
    setIsSubmitting(false);
    router.push(ROUTES.LOGIN);
  };

  return (
    <div className="min-h-screen bg-[#F0F6FF] flex items-center justify-center">
      {/* Frame 2608817 - 메인 컨테이너 */}
      <div className="flex flex-col items-center gap-8 w-full max-w-[325px] md:max-w-[400px] px-4">
        {/* Frame 2608814 - 로고 및 입력 필드 */}
        <div className="flex flex-col items-center gap-[30px] w-full">
          {/* Frame 2608812 - 로고 및 로그인 링크 */}
          <div className="flex flex-col items-center gap-4 w-full">
            {/* 로고 */}
            <Logo width={211} height={38} />
            
            {/* 로그인 링크 - Frame 2608811 */}
            <div className="flex flex-row items-start gap-2 w-[204px]">
              <span className="text-[16px] leading-[24px] font-normal text-black flex-none" style={{ fontFamily: 'Pretendard', width: '123px', height: '24px' }}>
                이미 회원이신가요?
              </span>
              <Link href={ROUTES.LOGIN} className="flex flex-col items-start flex-none" style={{ width: '73px', height: '20px' }}>
                <span className="text-[16px] leading-[19px] font-semibold text-[#6D6AFE] flex-none" style={{ fontFamily: 'Pretendard', width: '73px', height: '19px' }}>
                  로그인 하기
                </span>
                <div className="w-full h-[1px] bg-[#6D6AFE] flex-none" style={{ width: '73px' }} />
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

            {/* Frame 1135 - 이름 입력 */}
            <div className="flex flex-col items-start gap-3 w-full">
              <label className="text-[14px] leading-[17px] font-normal text-black" style={{ fontFamily: 'Pretendard' }}>
                이름
              </label>
              <div className="w-full">
                <Input
                  type="text"
                  placeholder="이름을 입력해주세요"
                  value={name}
                  onChange={(value) => {
                    setName(value);
                    if (nameError) {
                      validateName();
                    }
                  }}
                  onFocus={handleNameFocus}
                  onBlur={handleNameBlur}
                  state={nameState}
                  errorMessage={nameError}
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
                    if (confirmPassword) {
                      validateConfirmPassword();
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

            {/* Frame 1134 - 비밀번호 확인 입력 */}
            <div className="flex flex-col items-start gap-3 w-full">
              <label className="text-[14px] leading-[17px] font-normal text-black" style={{ fontFamily: 'Pretendard' }}>
                비밀번호 확인
              </label>
              <div className="w-full">
                <Input
                  type="password"
                  placeholder="비밀번호를 다시 입력해주세요"
                  value={confirmPassword}
                  onChange={(value) => {
                    setConfirmPassword(value);
                    if (confirmPasswordError) {
                      validateConfirmPassword();
                    }
                  }}
                  onFocus={handleConfirmPasswordFocus}
                  onBlur={handleConfirmPasswordBlur}
                  state={confirmPasswordState}
                  showIcon={true}
                  errorMessage={confirmPasswordError}
                  className="w-full max-w-[325px] md:max-w-[400px]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Frame 2608813 - 회원가입 버튼 */}
        <div className="flex flex-col items-center gap-4 w-full">
          <CTAButton
            size="lg"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full max-w-[325px] md:max-w-[400px]"
          >
            회원가입
          </CTAButton>
        </div>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense>
      <SignupPageContent />
    </Suspense>
  );
}
