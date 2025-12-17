import { Map, MapMarker, useKakaoLoader } from 'react-kakao-maps-sdk';
import styled from '@emotion/styled';
import { useState } from 'react';
import data from 'data.json';

const KakaoMap = () => {
  const { lat, lon } = data.mapInfo;

  const [loading, error] = useKakaoLoader({
    appkey: import.meta.env.VITE_APP_KAKAOMAP_JAVASCRIPT_KEY,
    libraries: ['services', 'clusterer'],
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [map, setMap] = useState<any>(null);

  if (error) {
    console.error('KakaoMap load error:', error);
    return (
      <MapPlaceholder>
        <span>지도를 불러오지 못했습니다</span>
        <RefreshLink onClick={() => window.location.reload()}>새로고침</RefreshLink>
      </MapPlaceholder>
    );
  }

  if (loading) {
    return (
      <MapPlaceholder>
        <span>지도 로딩 중...</span>
      </MapPlaceholder>
    );
  }

  const zoomIn = () => map?.setLevel(map.getLevel() - 1);
  const zoomOut = () => map?.setLevel(map.getLevel() + 1);

  return (
    <MapWrapper>
      <Map
        center={{ lat, lng: lon }}
        style={{ width: '100%', height: '230px', pointerEvents: 'none' }}
        level={3}
        draggable={false}
        zoomable={false}
        onCreate={setMap}>
        <MapMarker position={{ lat, lng: lon }} />
      </Map>
      {/* 커스텀 줌 컨트롤 (네이티브 스타일 모방) */}
      <CustomZoomControl>
        <ZoomButton onClick={zoomIn} aria-label="확대">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" fill="#333" />
          </svg>
        </ZoomButton>
        <Divider />
        <ZoomButton onClick={zoomOut} aria-label="축소">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path d="M19 13H5v-2h14v2z" fill="#333" />
          </svg>
        </ZoomButton>
      </CustomZoomControl>
    </MapWrapper>
  );
};

export default KakaoMap;

const MapWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 230px;
`;

const CustomZoomControl = styled.div`
  position: absolute;
  right: 10px;
  bottom: 10px;
  width: 32px;
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 3px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  z-index: 10;
  overflow: hidden;
  pointer-events: auto; /* 지도는 터치 무시해도 버튼은 터치 가능해야 함 */
`;

const ZoomButton = styled.button`
  width: 32px;
  height: 32px;
  border: none;
  background: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  transition: background-color 0.1s;

  &:active {
    background-color: #f1f1f1;
  }
`;

const Divider = styled.div`
  width: 24px;
  height: 1px;
  background-color: #e2e2e2;
  margin: 0 auto;
`;

const MapPlaceholder = styled.div`
  width: 100%;
  height: 230px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  font-family: 'Nanum Myeongjo', serif;
  font-size: 0.9rem;
  color: #666;
  gap: 10px;
`;

const RefreshLink = styled.span`
  color: #1a1a1a;
  text-decoration: underline;
  cursor: pointer;
  font-size: 0.8rem;
`;
