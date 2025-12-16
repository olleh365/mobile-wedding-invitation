import { motion, Variants } from 'framer-motion';
import styled from '@emotion/styled';

interface AnimatedTitleProps {
  children: string;
  className?: string;
}

// 글자별 애니메이션 variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

const letterVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    rotateX: -90,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

// 언더라인 애니메이션
const underlineVariants: Variants = {
  hidden: {
    scaleX: 0,
    opacity: 0,
  },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 0.6,
      delay: 0.3,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

/**
 * 글자가 하나씩 펼쳐지며 나타나는 타이틀 컴포넌트
 */
const AnimatedTitle = ({ children, className }: AnimatedTitleProps) => {
  // 공백 처리를 위해 문자열 분리
  const letters = children.split('');

  return (
    <TitleWrapper
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.8 }}
      variants={containerVariants}
    >
      <LetterContainer>
        {letters.map((letter, index) => (
          <Letter
            key={index}
            variants={letterVariants}
            style={{ display: letter === ' ' ? 'inline' : 'inline-block' }}
          >
            {letter === ' ' ? '\u00A0' : letter}
          </Letter>
        ))}
      </LetterContainer>
      <Underline variants={underlineVariants} />
    </TitleWrapper>
  );
};

export default AnimatedTitle;

const TitleWrapper = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 0 30px;
  perspective: 1000px;
`;

const LetterContainer = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
`;

const Letter = styled(motion.span)`
  font-family: 'Nanum Myeongjo', serif;
  font-size: 1.2rem;
  font-weight: 400;
  color: #1a1a1a;
  letter-spacing: 0.2em;
`;

const Underline = styled(motion.div)`
  width: 30px;
  height: 1px;
  background-color: #1a1a1a;
  margin-top: 16px;
  transform-origin: center;
`;
