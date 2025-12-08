import styled from '@emotion/styled';

const Container = styled.div`
  border-image-slice: 30% 49%; /* 이미지의 크기 설정 */
  background-color: #ffffff;
  width: 100%;
  max-width: 500px;
  margin: 0 auto;
  box-sizing: border-box;

  @media screen and (min-width: 500px) {
    width: 100%;
  }
`;
export default Container;
