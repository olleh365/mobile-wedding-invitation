import { useState } from 'react';
import styled from '@emotion/styled';
import PhotoGallery from './PhotoGallery.tsx';
import StoryBook from './StoryBook.tsx';

const GalleryWrap = () => {
  const [viewMode, setViewMode] = useState<'story' | 'grid'>('story');
  const [isMoreView, setIsMoreView] = useState(false);

  const handleStoryComplete = () => {
    setViewMode('grid');
    setIsMoreView(false); // 그리드 뷰 초기 상태
  };

  const onClickImageMoreViewButton = () => {
    setIsMoreView(!isMoreView);
  };

  return (
    <ContentsWrap>
      {viewMode === 'story' ? (
        <StoryBook onComplete={handleStoryComplete} />
      ) : (
        <>
          <ImageMoreWrap isMoreView={isMoreView}>
            {!isMoreView && <WhiteGradientOverlay />}
            <PhotoGallery />
          </ImageMoreWrap>
          {!isMoreView && <PlusButton onClick={onClickImageMoreViewButton}>더보기</PlusButton>}
        </>
      )}
    </ContentsWrap>
  );
};

export default GalleryWrap;

// 모노크롬 스타일
const ContentsWrap = styled.div`
  margin: 20px 0;
  box-sizing: border-box;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`;

const ImageMoreWrap = styled.div<{ isMoreView: boolean }>`
  position: relative;
  max-height: ${(props) =>
    props.isMoreView
      ? ''
      : '60vh'}; /* isMoreView 상태가 true일 때는 높이 제한 없이, false일 때는 작게 */
  overflow: hidden;
  width: 100%;
`;

const WhiteGradientOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(rgba(255, 255, 255, 0) 0%, rgb(255, 255, 255) 90%);
  pointer-events: none;
`;

const PlusButton = styled.div`
  font-family: 'Nanum Myeongjo', serif;
  width: auto;
  box-sizing: border-box;
  padding: 10px 40px;
  font-size: 0.9rem;
  align-items: center;
  border-radius: 0;
  border: 1px solid #1a1a1a;
  cursor: pointer;
  color: #1a1a1a;
  letter-spacing: 0.1em;
  transition: all 0.2s ease;

  &:hover {
    background: #1a1a1a;
    color: #ffffff;
  }
`;
