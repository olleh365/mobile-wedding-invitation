import styled from '@emotion/styled';
import { motion, Variants } from 'framer-motion';
import { siGooglecalendar } from 'simple-icons/icons';
import data from 'data.json';
import Host from '../Contact/Host.tsx';
import RoundButton from '@/components/RoundButton.tsx';
import { Caption } from '@/components/Text.tsx';

// 컨테이너 애니메이션 (stagger 효과)
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

// 각 줄 애니메이션
const lineVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 15,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
    },
  },
};

// 버튼 애니메이션 (마지막에 나타남)
const buttonVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      delay: 0.2,
      ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
    },
  },
};

const Invitation = () => {
  const { greeting } = data;

  // 메시지를 줄 단위로 분리
  const messageLines = greeting.message.split('\n');
  const eventDetailLines = greeting.eventDetail.split('\n');

  return (
    <InvitationWrapper
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      {/* 메시지 줄별 애니메이션 */}
      <MessageContainer>
        {messageLines.map((line, index) => (
          <AnimatedLine key={index} variants={lineVariants}>
            {line}
          </AnimatedLine>
        ))}
      </MessageContainer>

      {/* 혼주 정보 */}
      <motion.div variants={lineVariants}>
        <Host />
      </motion.div>

      {/* 예식 정보 */}
      <EventDetailContainer variants={lineVariants}>
        {eventDetailLines.map((line, index) => (
          <Caption key={index} textAlign={'center'}>
            {line}
          </Caption>
        ))}
      </EventDetailContainer>

      {/* 구글 캘린더 버튼 */}
      <motion.div variants={buttonVariants}>
        <RoundButton
          target="_blank"
          href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=허준우%20%26%20김정은%20결혼식&dates=20260201T050000Z/20260201T070000Z&details=2026년%202월%201일%20(일)%2014:00%0A호텔수성%20수성스퀘어%203층%20피오니홀&location=대구광역시%20수성구%20용학로%20106-7(두산동)%20호텔수성%20수성스퀘어%203층%20피오니홀"
          rel="noreferrer">
          <Icon viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d={siGooglecalendar.path} />
          </Icon>
          구글 캘린더 추가하기
        </RoundButton>
      </motion.div>
    </InvitationWrapper>
  );
};

export default Invitation;

const InvitationWrapper = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
`;

const MessageContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
`;

const AnimatedLine = styled(motion.p)`
  font-family: 'Nanum Myeongjo', serif;
  font-size: 0.95rem;
  line-height: 2.2;
  color: #1a1a1a;
  white-space: pre-line;
  letter-spacing: 0.02em;
  margin: 0;
  text-align: center;
`;

const EventDetailContainer = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Icon = styled.svg`
  width: 18px;
  height: 18px;
  fill: currentColor;
  margin-right: 8px;
`;
