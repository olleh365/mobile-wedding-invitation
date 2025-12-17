import styled from '@emotion/styled';
import { Phone, Copy } from 'lucide-react';
import kakaopay from '@/assets/icons/kakaopay.png?url';
import toss from '@/assets/icons/toss.png?url';
import { useToast } from '@/components/Toast.tsx';

interface IAccountProps {
  name: string;
  relation: string;
  bank: string;
  account: string;
  phone?: string;
  kakaopayAccount?: string;
  tossAccount?: string;
}
const AccountWrap = ({
  name,
  relation,
  bank,
  account,
  phone,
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

  const handleCall = () => {
    if (phone) {
      window.location.href = `tel:${phone}`;
    }
  };

  return (
    <Wrapper>
      <InfoRow>
        <Info>
          <Relation>{relation}</Relation>
          <Name>{name}</Name>
        </Info>
      </InfoRow>
      {phone && (
        <Details>
          <PhoneInfo>{phone}</PhoneInfo>
          <PhoneButton onClick={handleCall} aria-label="전화하기">
            <Phone size={14} color="#888" />
          </PhoneButton>
        </Details>
      )}
      <Details>
        <AccountInfo>
          {bank} {account}
        </AccountInfo>
        <CopyButton onClick={handleCopy} aria-label="계좌번호 복사">
          <Copy size={14} color="#888" />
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
  padding: 10px 0;
  border-bottom: 1px solid #e0e0e0;
  &:last-of-type {
    margin-bottom: 0;
    border-bottom: none;
  }
  display: flex;
  flex-direction: column;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
`;

const Info = styled.div`
  height: inherit;
  display: flex;
  align-items: center;
  gap: 8px;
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

const PhoneInfo = styled.div`
  font-size: 0.9rem;
  color: #666666;
`;

const PhoneButton = styled.button`
  border: 1px solid #e0e0e0;
  padding: 6px;
  cursor: pointer;
  outline: none;
  box-shadow: none;
  background: transparent;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    border-color: #1a1a1a;
    background: #f8f8f8;
  }
`;

const Details = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
`;

const AccountInfo = styled.div`
  font-size: 0.9rem;
  color: #666666;
`;

const CopyButton = styled.button`
  border: 1px solid #e0e0e0;
  border-radius: 0;
  padding: 6px;
  cursor: pointer;
  gap: 2px;
  outline: none;
  box-shadow: none;
  background: transparent;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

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
