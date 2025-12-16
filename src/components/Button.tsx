import styled from '@emotion/styled';

// 모노크롬 미니멀 버튼 스타일
const Button = styled.button`
  font-family: 'Nanum Myeongjo', serif;
  padding: 0.6em 1.2em;
  border-radius: 0;
  border: 1px solid #1a1a1a;
  outline: none;
  box-shadow: none;
  font-size: 0.85rem;
  cursor: pointer;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1a1a1a;
  text-decoration: none;
  gap: 4px;
  letter-spacing: 0.05em;
  transition: all 0.2s ease;

  &:hover {
    background: #1a1a1a;
    color: #ffffff;
  }
`.withComponent('a');

export default Button;
