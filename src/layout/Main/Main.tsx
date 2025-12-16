import styled from '@emotion/styled';
import { useState, useRef, useEffect } from 'react';
import data from 'data.json';
import mainImg from '@/assets/images/00.webp';
import DdayCounter from '@/components/DdayCounter';

// 이름에 글자 사이 공백 추가하는 함수
const formatName = (name: string): string => {
  return name.split('').join(' ');
};

// eventDetail에서 월/일 추출하는 함수
const parseDate = (eventDetail: string): { month: string; day: string } => {
  const match = eventDetail.match(/(\d+)년\s*(\d+)월\s*(\d+)일/);
  if (match) {
    return {
      month: match[2].padStart(2, '0'),
      day: match[3].padStart(2, '0'),
    };
  }
  return { month: '00', day: '00' };
};

const Main = () => {
  const { greeting, hostInfo } = data;
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // 신랑/신부 이름 추출
  const groomName = hostInfo[0].accountInfo.find((info) => info.relation === '신랑')?.name || '';
  const brideName = hostInfo[1].accountInfo.find((info) => info.relation === '신부')?.name || '';

  // 날짜 추출
  const { month, day } = parseDate(greeting.eventDetail);

  useEffect(() => {
    // Audio 객체 생성 (BGM 파일 경로는 추후 설정)
    const audio = new Audio('/bgm.mp3');
    audio.loop = true;
    audioRef.current = audio;

    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleBgm = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div>
      {/* 헤더 UI: 신랑/신부 이름 + 날짜 + BGM 아이콘 */}
      <HeaderContainer>
        <BgmButton onClick={toggleBgm} aria-label={isPlaying ? 'BGM 정지' : 'BGM 재생'}>
          {isPlaying ? (
            <SpeakerIcon viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M11 5L6 9H2V15H6L11 19V5Z"
                stroke="#666"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M15.54 8.46C16.4774 9.39764 17.004 10.6692 17.004 11.995C17.004 13.3208 16.4774 14.5924 15.54 15.53"
                stroke="#666"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M18.07 5.93C19.9447 7.80528 20.9979 10.3478 20.9979 13C20.9979 15.6522 19.9447 18.1947 18.07 20.07"
                stroke="#666"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </SpeakerIcon>
          ) : (
            <SpeakerIcon viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M11 5L6 9H2V15H6L11 19V5Z"
                stroke="#666"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M23 9L17 15"
                stroke="#666"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17 9L23 15"
                stroke="#666"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </SpeakerIcon>
          )}
        </BgmButton>

        <NameDateRow>
          <NameText>{formatName(groomName)}</NameText>
          <DateContainer>
            <DateNumber>{month}</DateNumber>
            <DateDivider />
            <DateNumber>{day}</DateNumber>
          </DateContainer>
          <NameText>{formatName(brideName)}</NameText>
        </NameDateRow>
      </HeaderContainer>

      <MainImg src={mainImg} />
      <SubTitle>{greeting.eventDetail}</SubTitle>
      <DdayCounter targetDate={new Date('2026-02-01T14:00:00')} />
    </div>
  );
};

export default Main;

// 헤더 컨테이너 - 모노크롬 미니멀 스타일
const HeaderContainer = styled.div`
  position: relative;
  padding: 10px 0 20px;
`;

// BGM 버튼
const BgmButton = styled.button`
  position: absolute;
  top: 24px;
  right: 0px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background-color 0.2s;

  &:hover {
    background-color: rgba(0, 0, 0, 0.03);
  }
`;

const SpeakerIcon = styled.svg`
  width: 22px;
  height: 22px;
`;

// 이름 + 날짜 행
const NameDateRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  padding-top: 30px;
`;

// 이름 텍스트 - 모노크롬
const NameText = styled.span`
  font-family: 'Nanum Myeongjo', serif;
  font-size: 1rem;
  color: #1a1a1a;
  letter-spacing: 0.4em;
  font-weight: 400;
`;

// 날짜 컨테이너
const DateContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
`;

// 날짜 숫자 - Cormorant Garamond 우아한 세리프
const DateNumber = styled.span`
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: 2.5rem;
  font-weight: 300;
  color: #1a1a1a;
  line-height: 1;
  letter-spacing: 0.05em;
`;

// 날짜 구분선
const DateDivider = styled.div`
  width: 36px;
  height: 1px;
  background-color: #1a1a1a;
  margin: 6px 0;
`;

// MainImg - Wrapper 패딩 상쇄하여 전체 폭 표시
const MainImg = styled.img`
  width: calc(100% + 48px);
  max-width: none;
  margin-left: -24px;
  margin-right: -24px;
  display: block;
`;

const SubTitle = styled.p`
  font-family: 'Nanum Myeongjo', serif;
  font-size: 0.9rem;
  color: #666666;
  line-height: 1.8;
  white-space: pre-line;
  letter-spacing: 0.02em;
  padding: 20px 0;
`;
