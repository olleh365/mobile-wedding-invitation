import styled from '@emotion/styled';
import Copy from '@/assets/icons/copy.svg?react';
import kakaopay from '@/assets/icons/kakaopay.png?url';
import toss from '@/assets/icons/toss.png?url';
import { useToast } from '@/components/Toast.tsx';

interface IAccountProps {
  name: string;
  relation: string;
  bank: string;
  account: string;
  kakaopayAccount?: string;
  tossAccount?: string;
}
const AccountWrap = ({
  name,
  relation,
  bank,
  account,
  kakaopayAccount,
  tossAccount,
}: IAccountProps) => {
  const { showToast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(account).then(
      () => {
        showToast('계좌번호가 복사되었습니다.');
      },
      () => {
        showToast('계좌번호 복사에 실패했습니다.');
      },
    );
  };

  return (
    <Wrapper>
      <Info>
        <Relation>{relation}</Relation>
        <Name>{name}</Name>
      </Info>
      <Details>
        <AccountInfo>
          {bank} {account}
        </AccountInfo>
        <CopyButton onClick={handleCopy}>
          <Copy fill="#dfdfdf" />
        </CopyButton>
      </Details>
      <AccountLinks>
        {kakaopayAccount && (
          <AccountButton href={kakaopayAccount} target="_blank" rel="noreferrer">
            <KakaopayImg src={kakaopay} alt="kakaopay" />
          </AccountButton>
        )}
        {tossAccount && (
          <AccountButton href={tossAccount} target="_blank" rel="noreferrer">
            <TossImg src={toss} alt="toss" />
          </AccountButton>
        )}
      </AccountLinks>
    </Wrapper>
  );
};

// 모노크롬 스타일
const Wrapper = styled.div`
  font-family: 'Nanum Myeongjo', serif;
  padding: 14px 0;
  border-bottom: 1px solid #e0e0e0;
  &:last-of-type {
    margin-bottom: 0;
    border-bottom: none;
  }
  display: flex;
  flex-direction: column;
`;

const Info = styled.div`
  height: inherit;
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 5px 0;
`;

const Relation = styled.span`
  color: #999999;
  font-size: 0.85rem;
`;

const Name = styled.span`
  font-size: 0.95rem;
  color: #1a1a1a;
  letter-spacing: 0.05em;
`;

const Details = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const AccountInfo = styled.div`
  font-size: 0.9rem;
  color: #666666;
`;

const CopyButton = styled.button`
  border: 1px solid #e0e0e0;
  border-radius: 0;
  padding: 0.3em 0.5em;
  cursor: pointer;
  gap: 2px;
  outline: none;
  box-shadow: none;
  background: transparent;
  transition: all 0.2s ease;

  &:hover {
    border-color: #1a1a1a;
  }
`;

const AccountLinks = styled.div`
  display: flex;
  width: 100%;
  gap: 8px;
  margin-top: 8px;
`;

const AccountButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e0e0e0;
  border-radius: 0;
  margin: 0;
  padding: 0.4em 0.8em;
  width: inherit;
  font-size: 0.7rem;
  cursor: pointer;
  gap: 2px;
  color: #1a1a1a;
  text-decoration: none;
  outline: none;
  box-shadow: none;
  background: transparent;
  transition: all 0.2s ease;

  &:hover {
    border-color: #1a1a1a;
  }
`.withComponent('a');

const KakaopayImg = styled.img`
  width: 50px;
`;

const TossImg = styled.img`
  width: 70px;
`;

export default AccountWrap;
