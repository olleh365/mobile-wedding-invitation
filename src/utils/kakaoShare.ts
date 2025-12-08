// Kakao SDK 타입 선언
declare global {
  interface Window {
    Kakao: {
      init: (appKey: string) => void;
      isInitialized: () => boolean;
      Share: {
        sendCustom: (options: { templateId: number }) => void;
      };
    };
  }
}

// Kakao SDK 초기화
export const initKakaoSDK = (): void => {
  if (window.Kakao && !window.Kakao.isInitialized()) {
    const appKey = import.meta.env.VITE_APP_KAKAOMAP_JAVASCRIPT_KEY;
    if (appKey) {
      window.Kakao.init(appKey);
      console.log('Kakao SDK 초기화 완료');
    }
  }
};

// 카카오톡 템플릿 공유
export const shareKakaoTemplate = (): void => {
  // SDK 초기화 확인
  if (!window.Kakao) {
    alert('카카오톡 SDK를 불러오지 못했습니다. 페이지를 새로고침 후 다시 시도해주세요.');
    return;
  }

  if (!window.Kakao.isInitialized()) {
    initKakaoSDK();
  }

  const templateId = import.meta.env.VITE_KAKAO_TEMPLATE_ID;

  if (!templateId) {
    alert('카카오톡 템플릿 ID가 설정되지 않았습니다.');
    console.error('VITE_KAKAO_TEMPLATE_ID 환경변수를 설정해주세요.');
    return;
  }

  try {
    window.Kakao.Share.sendCustom({
      templateId: Number(templateId),
    });
  } catch (error) {
    console.error('카카오톡 공유 실패:', error);
    alert('카카오톡 공유에 실패했습니다. 다시 시도해주세요.');
  }
};

