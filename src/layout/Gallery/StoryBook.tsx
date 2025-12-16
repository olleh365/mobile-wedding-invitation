import { useEffect, useRef, useState } from 'react';
import HTMLFlipBook from 'react-pageflip';
import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import images from '@/layout/Gallery/Images.ts';

interface StoryBookProps {
  onComplete: () => void;
}

const StoryBook = ({ onComplete }: StoryBookProps) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const bookRef = useRef<any>(null);
  const [isStarted, setIsStarted] = useState(false);
  const [flipTrigger, setFlipTrigger] = useState(0);

  // Auto-play logic
  useEffect(() => {
    if (!isStarted) return; // Wait for user to start

    const interval = setInterval(() => {
      if (bookRef.current) {
        const pageFlip = bookRef.current.pageFlip();
        if (pageFlip) {
          const totalPages = pageFlip.getPageCount();
          const currentPage = pageFlip.getCurrentPageIndex();

          if (currentPage < totalPages - 1) {
            pageFlip.flipNext();
          } else {
            // Last page reached
            clearInterval(interval);
            setTimeout(() => {
              onComplete(); // Transition to Grid view
            }, 1000);
          }
        }
      }
    }, 3000); // 3 seconds per page

    return () => clearInterval(interval);
  }, [isStarted, flipTrigger, onComplete]);

  const handleFlip = (e: { data: number }) => {
    // If user flips past cover (page 0), start auto-play
    if (e.data > 0 && !isStarted) {
      setIsStarted(true);
    }

    // Reset auto-play timer on every flip (manual or auto)
    if (isStarted) {
      setFlipTrigger((prev) => prev + 1);
    }

    // Check if last page is reached (cover + all photos = images.length + 1 pages, so last index is images.length)
    // After flipping to last page, clicking again should transition to grid
    if (bookRef.current) {
      const pageFlip = bookRef.current.pageFlip();
      if (pageFlip) {
        const totalPages = pageFlip.getPageCount();
        // If we've reached the last page
        if (e.data >= totalPages - 1) {
          setTimeout(() => {
            onComplete();
          }, 1000);
        }
      }
    }
  };

  return (
    <BookWrapper>
      <HTMLFlipBook
        width={360}
        height={540}
        size="fixed"
        minWidth={300}
        maxWidth={500}
        minHeight={450}
        maxHeight={750}
        maxShadowOpacity={0.5}
        showCover={true}
        mobileScrollSupport={true}
        className="demo-book"
        ref={bookRef}
        onFlip={handleFlip}
        style={{ margin: '0 auto' }}
        startPage={0}
        drawShadow={true}
        flippingTime={1000}
        usePortrait={true}
        startZIndex={0}
        autoSize={true}
        clickEventForward={true}
        useMouseEvents={true}
        swipeDistance={30}
        showPageCorners={true}
        disableFlipByClick={false}>
        {/* Cover Page */}
        <PageCover backgroundImage={images[0].source}>
          <BookTitle>Story Book</BookTitle>
          <BookSubtitle>The Wedding of</BookSubtitle>
          <BookSubtitle>Junwoo & Jungeun</BookSubtitle>
          {!isStarted && <OpenHint>Touch to Open</OpenHint>}
        </PageCover>

        {/* Photo Pages */}
        {images.map((image, index) => (
          <Page key={index}>
            <ImageContainer>
              <img src={image.source} alt={image.alt} />
            </ImageContainer>
            <PageNumber>- {index + 1} -</PageNumber>
          </Page>
        ))}
      </HTMLFlipBook>
    </BookWrapper>
  );
};

export default StoryBook;

// Styled Components

const BookWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px 0;
  background-color: transparent; 
`;

const PageCover = styled.div<{ backgroundImage?: string }>`
  background-color: #1a1a1a;
  background-image: ${(props) => (props.backgroundImage ? `url(${props.backgroundImage})` : 'none')};
  background-size: cover;
  background-position: center;
  color: #fff;
  border: 1px solid #000;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 1;

  /* Dark Overlay */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.75); /* 85% opacity black overlay */
    z-index: -1;
  }
`;

const bounce = keyframes`
  0%, 100% { transform: translateY(0); opacity: 0.7; }
  50% { transform: translateY(-5px); opacity: 1; }
`;

const OpenHint = styled.div`
  position: absolute;
  bottom: 50px;
  width: 100%;
  left: 0;
  font-size: 0.8rem;
  font-family: 'Nanum Myeongjo', serif;
  color: rgba(255, 255, 255, 0.9);
  animation: ${bounce} 2s infinite ease-in-out;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  letter-spacing: 0.1em;
  
  &::before {
    content: '👆';
    font-size: 1.2rem;
    filter: grayscale(100%);
  }
`;

const BookTitle = styled.h1`
  font-family: 'Cormorant Garamond', serif;
  font-size: 2.5rem;
  margin-bottom: 10px;
  font-weight: 500;
`;

const BookSubtitle = styled.p`
  font-family: 'Nanum Myeongjo', serif;
  font-size: 1rem;
  color: #ccc;
  margin: 5px 0;
`;

const Page = styled.div`
  background-color: #fff;
  border: 1px solid #e0e0e0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const ImageContainer = styled.div`
  width: 100%;
  height: 85%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const PageNumber = styled.div`
  margin-top: 15px;
  font-size: 0.8rem;
  color: #999;
  font-family: 'Cormorant Garamond', serif;
`;
