import styled from '@emotion/styled';
import data from 'data.json';
import AccountWrap from './AccountWrap.tsx';
import Accordion from '@/components/Accordion.tsx';

const Account = () => {
  const { hostInfo } = data;
  return (
    <>
    <GuidanceMessage>
      축하의 마음만으로도 충분히 감사드립니다.
      </GuidanceMessage>
    <HostInfoWrapper>
      {hostInfo.map((host, hostIndex) => {
        return (
          <Accordion title={host.host} key={host.host} index={hostIndex}>
            {host.accountInfo.map((account) => {
              return (
                <AccountWrap
                  key={account.name}
                  name={account.name}
                  relation={account.relation}
                  bank={account.bank}
                  account={account.account}
                  phone={account.phone}
                  kakaopayAccount={account.kakaopayAccount}
                  tossAccount={account.tossAccount}
                />
              );
            })}
          </Accordion>
        );
      })}
    </HostInfoWrapper>
    </>
  );
};

export default Account;

const HostInfoWrapper = styled.div`
  display: flex;
  width: 90%;
  flex-direction: column;
  padding: 20px;
`;

const GuidanceMessage = styled.p`
  font-family: 'Nanum Myeongjo', serif;
  font-size: 1rem;
  color: #666;
  text-align: center;
  line-height: 1.8;
  margin: 0;
  white-space: pre-line;
`;
