import styled from '@emotion/styled';

// 모노크롬 미니멀 섹션 래퍼
const Wrapper = styled.section`
  display: flex;
  align-items: center;
  flex-direction: column;
  color: #1a1a1a;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  padding: 20px 24px 40px;
  position: relative;

  /* 섹션 상단 미묘한 구분선 */
  &:not(:first-of-type)::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 1px;
    height: 40px;
    background: linear-gradient(to bottom, transparent, #e0e0e0, transparent);
  }
`;

export default Wrapper;
