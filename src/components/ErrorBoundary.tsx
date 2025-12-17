import { Component, ReactNode } from 'react';
import styled from '@emotion/styled';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

/**
 * React 컴포넌트 에러를 잡아서 앱 전체가 크래시되는 것을 방지
 * 카카오톡 웹뷰 등에서 발생할 수 있는 예기치 않은 에러 처리
 */
class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // 에러 로깅 (프로덕션에서는 에러 모니터링 서비스로 전송 가능)
    console.error('ErrorBoundary caught an error:', error);
    console.error('Error info:', errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // 사용자에게 보여줄 폴백 UI
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <ErrorContainer>
          <ErrorMessage>
            페이지를 불러오는 중 문제가 발생했습니다.
          </ErrorMessage>
          <RefreshButton onClick={() => window.location.reload()}>
            새로고침
          </RefreshButton>
          {process.env.NODE_ENV === 'development' && this.state.error && (
            <ErrorDetail>{this.state.error.message}</ErrorDetail>
          )}
        </ErrorContainer>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  padding: 24px;
  text-align: center;
  font-family: 'Nanum Myeongjo', serif;
`;

const ErrorMessage = styled.p`
  font-size: 1rem;
  color: #1a1a1a;
  margin-bottom: 20px;
  line-height: 1.6;
`;

const RefreshButton = styled.button`
  padding: 12px 32px;
  font-family: 'Nanum Myeongjo', serif;
  font-size: 0.9rem;
  color: #1a1a1a;
  background: transparent;
  border: 1px solid #1a1a1a;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #1a1a1a;
    color: #ffffff;
  }
`;

const ErrorDetail = styled.pre`
  margin-top: 20px;
  padding: 12px;
  background: #f5f5f5;
  font-size: 0.75rem;
  color: #666;
  max-width: 100%;
  overflow-x: auto;
  white-space: pre-wrap;
  word-break: break-all;
`;
