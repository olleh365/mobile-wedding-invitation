import { useEffect } from 'react';
import styled from '@emotion/styled';
import { siKakaotalk } from 'simple-icons/icons';
import Button from '@/components/Button.tsx';
import { initKakaoSDK, shareKakaoTemplate } from '@/utils/kakaoShare';
import { useToast } from '@/components/Toast.tsx';

const BottomActionBar = () => {
  useEffect(() => {
    initKakaoSDK();
  }, []);

  const { showToast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href).then(
      () => {
        showToast('주소가 복사되었습니다.');
      },
      () => {
        showToast('주소 복사에 실패했습니다.');
      },
    );
  };

  const handleKakaoShare = () => {
    shareKakaoTemplate();
  };

  return (
    <BottomActionBarWrapper>
      <Button onClick={handleKakaoShare}>
        <Icon viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d={siKakaotalk.path} />
        </Icon>
        카톡 공유하기
      </Button>
      <Button onClick={handleCopy}>
        <Icon viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 1H4C2.9 1 2 1.9 2 3V17H4V3H16V1ZM19 5H8C6.9 5 6 5.9 6 7V21C6 22.1 6.9 23 8 23H19C20.1 23 21 22.1 21 21V7C21 5.9 20.1 5 19 5ZM19 21H8V7H19V21Z" />
        </Icon>
        링크 복사하기
      </Button>
    </BottomActionBarWrapper>
  );
};

export default BottomActionBar;

const BottomActionBarWrapper = styled.nav`
  min-width: 280px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 24px 0 calc(24px + env(safe-area-inset-bottom));
  border-top: 1px solid var(--color-gray-border);
  background: var(--color-white);
  margin-bottom: 80px;
`;

const Icon = styled.svg`
  width: 18px;
  height: 18px;
  fill: currentColor;
`;
