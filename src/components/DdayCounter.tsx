import styled from '@emotion/styled';
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns';
import { useEffect, useState } from 'react';

interface DdayCounterProps {
  targetDate: Date;
}

const DdayCounter = ({ targetDate }: DdayCounterProps) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      
      const days = differenceInDays(targetDate, now);
      const hours = differenceInHours(targetDate, now) % 24;
      const minutes = differenceInMinutes(targetDate, now) % 60;
      const seconds = differenceInSeconds(targetDate, now) % 60;

      setTimeLeft({ days, hours, minutes, seconds });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <Container>
      <Title>We are getting married in</Title>
      <CountWrapper>
        <TimeBox>
          <Number>{timeLeft.days}</Number>
          <Label>DAYS</Label>
        </TimeBox>
        <Divider>:</Divider>
        <TimeBox>
          <Number>{timeLeft.hours}</Number>
          <Label>HOUR</Label>
        </TimeBox>
        <Divider>:</Divider>
        <TimeBox>
          <Number>{timeLeft.minutes}</Number>
          <Label>MIN</Label>
        </TimeBox>
        <Divider>:</Divider>
        <TimeBox>
          <Number>{timeLeft.seconds}</Number>
          <Label>SEC</Label>
        </TimeBox>
      </CountWrapper>
    </Container>
  );
};

export default DdayCounter;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 40px 0;
  padding: 20px 0;
  width: 100%;
`;

const Title = styled.div`
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.1rem;
  letter-spacing: 0.2em;
  color: #8a8a8a;
  margin-bottom: 24px;
  text-transform: uppercase;
`;

const CountWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
`;

const TimeBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 45px;
`;

const Number = styled.span`
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.8rem;
  font-weight: 300;
  color: #1a1a1a;
  line-height: 1;
  margin-bottom: 4px;
`;

const Label = styled.span`
  font-family: 'Nanum Myeongjo', serif;
  font-size: 0.6rem;
  color: #8a8a8a;
  letter-spacing: 0.1em;
`;

const Divider = styled.span`
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.2rem;
  color: #ccc;
  padding-bottom: 12px;
`;
