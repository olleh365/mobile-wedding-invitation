import { ReactNode, useState } from 'react';
import styled from '@emotion/styled';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import ExpandMore from '@/assets/icons/expand_more.svg?react';

interface IAccordionProps {
  title: string;
  children: ReactNode;
  index?: number; // stagger 딜레이용
}

// Accordion 자체 애니메이션
const accordionVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: index * 0.15,
      ease: [0.25, 0.1, 0.25, 1],
    },
  }),
};

// 콘텐츠 펼쳐지는 애니메이션
const contentVariants: Variants = {
  hidden: {
    opacity: 0,
    height: 0,
  },
  visible: {
    opacity: 1,
    height: 'auto',
    transition: {
      height: {
        duration: 0.4,
        ease: [0.25, 0.1, 0.25, 1],
      },
      opacity: {
        duration: 0.3,
        delay: 0.1,
      },
    },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: {
      height: {
        duration: 0.3,
        ease: [0.25, 0.1, 0.25, 1],
      },
      opacity: {
        duration: 0.2,
      },
    },
  },
};

// 내부 아이템 stagger 애니메이션
const itemContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -20,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

const Accordion = ({ title, children, index = 0 }: IAccordionProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <AccordionWrapper
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={accordionVariants}
      custom={index}
    >
      <AccordionHeader isActive={isOpen} onClick={toggleAccordion}>
        <p>{title}</p>
        <IconWrapper isActive={isOpen}>
          <ExpandMore fill="#1a1a1a" />
        </IconWrapper>
      </AccordionHeader>

      <AnimatePresence>
        {isOpen && (
          <ContentWrapper
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <AccordionContent
              variants={itemContainerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* children을 배열로 처리하여 각각 애니메이션 적용 */}
              {Array.isArray(children) ? (
                children.map((child, idx) => (
                  <motion.div key={idx} variants={itemVariants}>
                    {child}
                  </motion.div>
                ))
              ) : (
                <motion.div variants={itemVariants}>{children}</motion.div>
              )}
            </AccordionContent>
          </ContentWrapper>
        )}
      </AnimatePresence>
    </AccordionWrapper>
  );
};

export default Accordion;

// 모노크롬 스타일 - 깔끔한 라인과 미니멀 디자인
const AccordionWrapper = styled(motion.div)`
  font-family: 'Nanum Myeongjo', serif;
  border: 1px solid #e0e0e0;
  margin-bottom: 12px;
  border-radius: 0;
  overflow: hidden;
`;

const AccordionHeader = styled.div<{ isActive: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: ${(props) => (props.isActive ? '#f5f5f5' : '#fafafa')};
  padding: 0 20px;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #f0f0f0;
  }

  & > p {
    color: #1a1a1a;
    font-size: 0.95rem;
    letter-spacing: 0.05em;
  }
`;

const IconWrapper = styled.span<{ isActive: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
  transition: transform 0.3s ease;
  transform: ${(props) => (props.isActive ? 'rotate(180deg)' : 'rotate(0deg)')};
`;

const ContentWrapper = styled(motion.div)`
  overflow: hidden;
`;

const AccordionContent = styled(motion.div)`
  font-size: 0.9rem;
  text-align: justify;
  padding: 16px 20px;
  background-color: #ffffff;
  border-top: 1px solid #e0e0e0;
`;
