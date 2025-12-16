import styled from '@emotion/styled';

// 모노크롬 미니멀 라운드 버튼
const RoundButton = styled.button`
  font-family: 'Nanum Myeongjo', serif;
  padding: 0.6em 1.4em;
  border-radius: 0;
  border: 1px solid #e0e0e0;
  outline: none;
  box-shadow: none;
  font-size: 0.85rem;
  cursor: pointer;
  color: #666666;
  text-decoration: none;
  background-color: transparent;
  letter-spacing: 0.03em;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  &:hover {
    border-color: #1a1a1a;
    color: #1a1a1a;
  }
`.withComponent('a');

export default RoundButton;
