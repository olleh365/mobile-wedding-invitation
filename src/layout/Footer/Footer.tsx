import styled from '@emotion/styled';

const Footer = () => {
  return (
    <FooterWrapper>
      Made with  by Junwoo & Jeongeun
    </FooterWrapper>
  );
};

export default Footer;

const FooterWrapper = styled.footer`
  width: 100%;
  padding: 40px 20px;
  text-align: center;
  font-family: 'Satisfy', cursive;
  font-size: 1.3rem;
  color: #666;
  background-color: #ffffff;
  border-top: 1px solid #e0e0e0;
`;
