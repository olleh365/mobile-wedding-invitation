import React from 'react';
import styled from '@emotion/styled';
import data from 'data.json';
import { BrideAndGroom } from '@/types/data.ts';

const Host = () => {
  const { groom, bride } = data.greeting.host;
  return (
    <>
      <HostContainer>
        <HostInfo person={groom} />
        <HostInfo person={bride} />
      </HostContainer>
    </>
  );
};

export default Host;

const HostInfo = ({ person }: { person: BrideAndGroom }) => {
  return (
    <HostDetails>
      <Parents>
        {person.parents && (
          <>
            {person.parents.map((parent, index) => (
              <React.Fragment key={index}>
                {index > 0 && ' · '}
                {parent.name}
              </React.Fragment>
            ))}
          </>
        )}
      </Parents>
      <RelationText>
        <div>의</div>
        <Relation>{person.relation}</Relation>
      </RelationText>
      <HighlightedName>{person.name}</HighlightedName>
    </HostDetails>
  );
};

// 모노크롬 스타일
const HighlightedName = styled.span`
  font-family: 'Nanum Myeongjo', serif;
  font-weight: 400;
  font-size: 1rem;
  color: #1a1a1a;
  letter-spacing: 0.1em;
  width: 60px;
  text-align: left;
  display: inline-block;
`;

const HostContainer = styled.div`
  gap: 12px;
  font-family: 'Nanum Myeongjo', serif;
  display: flex;
  flex-direction: column;
`;

const HostDetails = styled.div`
  padding: 0 40px;
  justify-content: center;
  white-space: nowrap;
  display: flex;
  gap: 8px;
  text-align: center;
  align-items: center;
  font-weight: 400;
  color: #666666;
  font-size: 0.9rem;
`;

const Parents = styled.div`
  width: 110px;
  text-align: right;
  display: inline-block;
`;

const RelationText = styled.div`
  font-style: normal;
  line-height: 1.6;
  width: 50px;
  display: flex;
  gap: 6px;
  color: #999999;
  justify-content: center;
`;

const Relation = styled.div`
  width: inherit;
  color: #666666;
`;
