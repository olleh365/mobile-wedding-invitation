import styled from '@emotion/styled';

// 섹션 제목 - 모노크롬 미니멀 스타일
export const Heading1 = styled.p`
  font-family: 'Nanum Myeongjo', serif;
  font-size: 1.2rem;
  font-weight: 400;
  margin: 0;
  padding: 40px 0 30px;
  color: #1a1a1a;
  letter-spacing: 0.2em;
  white-space: pre-line;
  position: relative;

  &::after {
    content: '';
    display: block;
    width: 30px;
    height: 1px;
    background-color: #1a1a1a;
    margin: 16px auto 0;
  }
`;

export const Heading2 = styled.p`
  font-family: 'Nanum Myeongjo', serif;
  font-size: 1rem;
  margin: 10px;
  color: #1a1a1a;
  letter-spacing: 0.1em;
  white-space: pre-line;
`;

export const PointTitle = styled.p`
  font-family: 'Nanum Myeongjo', serif;
  font-size: 0.9rem;
  line-height: 1.4;
  margin: 0;
  color: #1a1a1a;
  letter-spacing: 0.05em;
  white-space: pre-line;
`;

export const Paragraph = styled.p`
  font-family: 'Nanum Myeongjo', serif;
  font-size: 0.95rem;
  line-height: 2.2;
  color: #1a1a1a;
  white-space: pre-line;
  letter-spacing: 0.02em;
`;

export const Caption = styled.p<{ textAlign?: string }>`
  font-family: 'Nanum Myeongjo', serif;
  font-size: 0.9rem;
  font-weight: 400;
  color: #666666;
  text-align: ${(props) => (props.textAlign ? props.textAlign : 'start')};
  white-space: pre-line;
  letter-spacing: 0.02em;
`;
