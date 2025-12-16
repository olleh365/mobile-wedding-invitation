import styled from '@emotion/styled';
import { siGooglecalendar } from 'simple-icons/icons';
import data from 'data.json';
import Host from '../Contact/Host.tsx';
import RoundButton from '@/components/RoundButton.tsx';
import { Caption, Paragraph } from '@/components/Text.tsx';

const Invitation = () => {
  const { greeting } = data;
  return (
    <InvitationWrapper>
      <Paragraph>{greeting.message}</Paragraph>
      <Host />
      <Caption textAlign={'center'}>{greeting.eventDetail}</Caption>
      {/* 구글 캘린더 추가하기 */}
      <RoundButton
        target="_blank"
        href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=허준우%20%26%20김정은%20결혼식&dates=20260201T050000Z/20260201T070000Z&details=2026년%202월%201일%20(일)%2014:00%0A호텔수성%20수성스퀘어%203층%20피오니홀&location=대구광역시%20수성구%20용학로%20106-7(두산동)%20호텔수성%20수성스퀘어%203층%20피오니홀"
        rel="noreferrer">
        <Icon viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d={siGooglecalendar.path} />
        </Icon>
        구글 캘린더 추가하기
      </RoundButton>
    </InvitationWrapper>
  );
};

export default Invitation;

const InvitationWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
`;

const Icon = styled.svg`
  width: 18px;
  height: 18px;
  fill: currentColor;
  margin-right: 8px;
`;
