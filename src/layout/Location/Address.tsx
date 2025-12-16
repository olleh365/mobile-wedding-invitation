import styled from '@emotion/styled';
import data from 'data.json';
import { Caption, PointTitle } from '@/components/Text.tsx';
import { ILocationInfo } from '@/types/data.ts';
import { SquareParking, BusFront } from 'lucide-react';

const getIcon = (title: string) => {
  if (title.includes('주차')) {
    return <SquareParking size={20} />;
  }
  if (title.includes('지하철') || title.includes('버스')) {
    return <BusFront size={20} />;
  }
  return null;
};

const Address = () => {
  const { locationInfo } = data;
  return (
    <WayWrapper>
      {locationInfo?.map((item: ILocationInfo) => {
        const { title, desc } = item;
        return (
          <Way key={title}>
            <TitleRow>
              {getIcon(title)}
              <PointTitle>{title}</PointTitle>
            </TitleRow>
            <Caption>{desc}</Caption>
          </Way>
        );
      })}
    </WayWrapper>
  );
};

export default Address;

const WayWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin: 20px 0px;
  gap: 20px;
`;

const Way = styled.div`
  display: flex;
  flex-direction: column;
  text-align: left;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;
