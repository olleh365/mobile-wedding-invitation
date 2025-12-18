import { useState } from 'react';
import styled from '@emotion/styled';
import { push, ref, serverTimestamp } from 'firebase/database';
import { realtimeDb } from '../../firebase.ts';
import { useToast } from '@/components/Toast.tsx';
import FileUploader from './FileUploader.tsx';
import {
  getUploadPeriodStatus,
  uploadMultipleFiles,
} from '@/utils/uploadUtils';

const guestbookRef = ref(realtimeDb, 'guestbook');

const CommentForm = () => {
  const [name, setName] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [videoFiles, setVideoFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const { showToast } = useToast();

  const handleFilesChange = (images: File[], videos: File[]) => {
    setImageFiles(images);
    setVideoFiles(videos);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // 1. 이름, 메시지 필수 검증
    if (!name || !message) {
      showToast('이름과 메시지를 채워주세요.');
      return;
    }

    setIsSubmitting(true);
    setUploadProgress(0);

    try {
      let imageUrls: string[] = [];
      let videoUrls: string[] = [];
      const hasFiles = imageFiles.length > 0 || videoFiles.length > 0;

      // 2. 파일이 첨부된 경우 업로드 기간 검증
      if (hasFiles) {
        const periodStatus = getUploadPeriodStatus();
        
        if (!periodStatus.canUpload) {
          // 파일은 업로드하지 않고, 토스트 메시지 표시
          showToast(periodStatus.message!);
        } else {
          // 파일 업로드 진행
          const totalFiles = imageFiles.length + videoFiles.length;
          let completedFiles = 0;

          const onFileComplete = () => {
            completedFiles++;
            setUploadProgress(Math.round((completedFiles / totalFiles) * 100));
          };

          // 이미지 업로드
          if (imageFiles.length > 0) {
            imageUrls = await uploadMultipleFiles(
              imageFiles,
              name,
              undefined,
              onFileComplete
            );
          }

          // 영상 업로드
          if (videoFiles.length > 0) {
            videoUrls = await uploadMultipleFiles(
              videoFiles,
              name,
              undefined,
              onFileComplete
            );
          }
        }
      }

      // 3. 메시지는 항상 저장
      const guestbookMessage = {
        sender: name,
        message: message,
        createdAt: serverTimestamp(),
        date: new Date().toLocaleString('ko-KR'),
        imageUrls: imageUrls.length > 0 ? imageUrls : null,
        videoUrls: videoUrls.length > 0 ? videoUrls : null,
      };

      await push(guestbookRef, guestbookMessage);

      showToast('메시지를 보냈습니다. 💌');
      
      // 폼 초기화
      setName('');
      setMessage('');
      setImageFiles([]);
      setVideoFiles([]);
    } catch (error) {
      console.error('Submit error:', error);
      if (error instanceof Error) {
        showToast(error.message);
      } else {
        showToast('메시지 전송에 실패했습니다. 다시 시도해주세요.');
      }
    } finally {
      setIsSubmitting(false);
      setUploadProgress(0);
    }
  };

  return (
    <FormWrapper onSubmit={handleSubmit}>
      <NameInput
        placeholder="이름"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={isSubmitting}
      />
      <MessageInput
        placeholder="메시지"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        disabled={isSubmitting}
      />

      <FileUploader
        onFilesChange={handleFilesChange}
        showToast={showToast}
        disabled={isSubmitting}
      />

      {isSubmitting && uploadProgress > 0 && (
        <ProgressWrapper>
          <ProgressBar style={{ width: `${uploadProgress}%` }} />
          <ProgressText>업로드 중... {uploadProgress}%</ProgressText>
        </ProgressWrapper>
      )}

      <SubmitButton type="submit" disabled={isSubmitting}>
        {isSubmitting ? '전송 중...' : '등록'}
      </SubmitButton>
    </FormWrapper>
  );
};

// 모노크롬 미니멀 폼 스타일
const FormWrapper = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow: visible;
  align-items: center;
  width: 90%;
  max-width: 320px;
`;

const NameInput = styled.input`
  width: 100%;
  box-sizing: border-box;
  border-radius: 0;
  padding: 12px;
  font-size: 0.9rem;
  line-height: 1;
  outline: none;
  border: 1px solid #e0e0e0;
  font-family: 'Nanum Myeongjo', serif;
  font-weight: 400;

  color: #1a1a1a;
  transition: border-color 0.2s ease;

  &::placeholder {
    color: #999999;
  }

  &:focus {
    border-color: #1a1a1a;
  }

  &:disabled {
    background-color: #f5f5f5;
    color: #999;
  }
`;

const MessageInput = styled.textarea`
  width: 100%;
  height: 80px;
  box-sizing: border-box;
  border-radius: 0;
  padding: 12px;
  font-size: 0.9rem;
  line-height: 1.6;
  outline: none;
  border: 1px solid #e0e0e0;
  resize: none;
  font-family: 'Nanum Myeongjo', serif;
  font-weight: 400;
  color: #1a1a1a;
  transition: border-color 0.2s ease;

  &::placeholder {
    color: #999999;
  }

  &:focus {
    border-color: #1a1a1a;
  }

  &:disabled {
    background-color: #f5f5f5;
    color: #999;
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  margin-top: 12px;
  padding: 12px;
  border-radius: 0;
  font-size: 0.9rem;
  line-height: 1;
  border: 1px solid #1a1a1a;
  background-color: transparent;
  font-family: 'Nanum Myeongjo', serif;
  font-weight: 400;
  color: #1a1a1a;
  cursor: pointer;
  letter-spacing: 0.1em;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background-color: #1a1a1a;
    color: #ffffff;
  }

  &:disabled {
    border-color: #ccc;
    color: #ccc;
    cursor: not-allowed;
  }
`;

const ProgressWrapper = styled.div`
  width: 100%;
  position: relative;
  height: 24px;
  background: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
`;

const ProgressBar = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #1a1a1a, #333);
  transition: width 0.3s ease;
`;

const ProgressText = styled.span`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 0.75rem;
  color: #666;
  font-family: 'Nanum Myeongjo', serif;
`;

export default CommentForm;
