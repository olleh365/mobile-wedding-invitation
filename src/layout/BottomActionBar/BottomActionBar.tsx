import { useEffect } from 'react';
import styled from '@emotion/styled';
import Share from '@/assets/icons/share.svg?react';
import Button from '@/components/Button.tsx';
import { initKakaoSDK, shareKakaoTemplate } from '@/utils/kakaoShare';

const BottomActionBar = () => {
  useEffect(() => {
    initKakaoSDK();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href).then(
      () => {
        alert('주소가 복사되었습니다.😉😉');
      },
      () => {
        alert('주소 복사에 실패했습니다.🥲🥲');
      },
    );
  };

  const handleKakaoShare = () => {
    shareKakaoTemplate();
  };

  return (
    <BottomActionBarWrapper>
      <Button onClick={handleKakaoShare}>
        <KakaoIcon viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12 3C6.48 3 2 6.58 2 11C2 13.78 3.82 16.21 6.56 17.58L5.56 21.26C5.5 21.5 5.73 21.71 5.96 21.58L10.36 18.84C10.9 18.94 11.44 19 12 19C17.52 19 22 15.42 22 11C22 6.58 17.52 3 12 3Z"
            fill="#1a1a1a"
          />
        </KakaoIcon>
        카톡
      </Button>
      <Button onClick={handleCopy}>
        <Share fill="#1a1a1a" />
        공유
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
  margin-bottom: 40px;
`;

const KakaoIcon = styled.svg`
  width: 18px;
  height: 18px;
`;
