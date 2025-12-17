import { useState, useEffect } from 'react';
import { motion, Variants } from 'framer-motion';
import styled from '@emotion/styled';
import Account from '@/layout/Account/Account.tsx';
import Container from '@/layout/Container.tsx';
import BottomActionBar from '@/layout/BottomActionBar/BottomActionBar';
import GalleryWrap from '@/layout/Gallery/GalleryWrap.tsx';
import Guestbook from '@/layout/Guestbook/Guestbook.tsx';
import Invitation from '@/layout/Invitation/Invitation.tsx';
import Location from '@/layout/Location/Location.tsx';
import Main from '@/layout/Main/Main.tsx';
import { ToastProvider } from '@/components/Toast.tsx';
import Footer from '@/layout/Footer/Footer.tsx';
import { AnimatedWrapper } from '@/components/AnimatedSection.tsx';
import AnimatedTitle from '@/components/AnimatedTitle.tsx';
import FloatingPetals from '@/components/FloatingPetals.tsx';
import images from '@/layout/Gallery/Images.ts';
import { useImagePreloader } from '@/hooks/useImagePreloader';
import mainImg from '@/assets/images/00.webp';

// cubic-bezier 이징 (튜플 타입으로 정확히 지정)
const smoothEase: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

// 섹션별 애니메이션 설정
const sectionAnimation: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: smoothEase,
    },
  },
};

// 콘텐츠 애니메이션 (제목 다음에 나타남)
const contentAnimation: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: 0.2,
      ease: smoothEase,
    },
  },
};

function App() {
  const [isReady, setIsReady] = useState(false);

  // 메인 이미지 프리로딩 (안전하게 처리)
  useEffect(() => {
    let isMounted = true;
    
    const showApp = () => {
      if (isMounted) {
        setIsReady(true);
      }
    };

    const img = new Image();
    img.onload = showApp;
    img.onerror = showApp;
    img.src = mainImg;

    // 이미 캐시되어 있는 경우 즉시 표시
    if (img.complete) {
      showApp();
    }

    // 2초 후에는 무조건 앱 표시 (안전장치)
    const timeout = setTimeout(showApp, 2000);

    return () => {
      isMounted = false;
      clearTimeout(timeout);
    };
  }, []);

  // 갤러리 이미지 프리로딩 (백그라운드)
  const imageSources = images.map((img) => img.source);
  useImagePreloader(imageSources);

  // 메인 이미지 로딩 중
  if (!isReady) {
    return (
      <LoadingScreen>
        <LoadingText>소중한 분들을 초대합니다</LoadingText>
      </LoadingScreen>
    );
  }

  return (
    <ToastProvider>
      {/* 파티클 효과 (배경) */}
      <FloatingPetals />

      <Container>
        {/* 메인 섹션 - 첫 화면은 바로 보이게 */}
        <AnimatedWrapper
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}>
          <Main />
        </AnimatedWrapper>

        {/* 모시는 글 */}
        <AnimatedWrapper
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionAnimation}>
          <AnimatedTitle>모시는 글</AnimatedTitle>
          <motion.div variants={contentAnimation} style={{ width: '100%' }}>
            <Invitation />
          </motion.div>
        </AnimatedWrapper>

        {/* 갤러리 */}
        <AnimatedWrapper
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={sectionAnimation}>
          <AnimatedTitle>Gallery</AnimatedTitle>
          <motion.div variants={contentAnimation} style={{ width: '100%' }}>
            <GalleryWrap />
          </motion.div>
        </AnimatedWrapper>

        {/* 오시는 길 */}
        <AnimatedWrapper
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionAnimation}>
          <AnimatedTitle>오시는 길</AnimatedTitle>
          <motion.div
            variants={contentAnimation}
            style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
            <Location />
          </motion.div>
        </AnimatedWrapper>

        {/* 마음 전하실 곳 */}
        <AnimatedWrapper
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionAnimation}>
          <AnimatedTitle>마음 전하실 곳</AnimatedTitle>
          <motion.div variants={contentAnimation} style={{ width: '100%' }}>
            <Account />
          </motion.div>
        </AnimatedWrapper>

        {/* 신랑 신부에게 (방명록) */}
        <AnimatedWrapper
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionAnimation}>
          <AnimatedTitle>신랑 신부에게</AnimatedTitle>
          <motion.div variants={contentAnimation} style={{ width: '100%' }}>
            <Guestbook />
          </motion.div>
        </AnimatedWrapper>

        <BottomActionBar />
      </Container>

      {/* 푸터 */}
      <AnimatedWrapper
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { duration: 0.8, ease: 'easeOut' },
          },
        }}
        style={{ paddingBottom: 0 }}>
        <Footer />
      </AnimatedWrapper>
    </ToastProvider>
  );
}

export default App;

// 로딩 화면 스타일
const LoadingScreen = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #fff;
`;

const LoadingText = styled.span`
  font-family: 'Nanum Myeongjo', serif;
  font-size: 0.95rem;
  color: #555;
  letter-spacing: 0.05em;
`;
