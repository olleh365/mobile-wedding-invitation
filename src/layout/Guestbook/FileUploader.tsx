import { useState, useRef, useCallback } from 'react';
import styled from '@emotion/styled';
import { Camera, Video, X, Plus } from 'lucide-react';
import {
  isImageFile,
  isVideoFile,
  validateFileSize,
  validateFileType,
  validateFileCount,
  getUploadPeriodStatus,
  formatFileSize,
  MAX_IMAGES_PER_USER,
  MAX_VIDEOS_PER_USER,
} from '@/utils/uploadUtils';

interface FileUploaderProps {
  onFilesChange: (images: File[], videos: File[]) => void;
  showToast: (message: string) => void;
  disabled?: boolean;
}

interface FilePreview {
  file: File;
  preview: string;
  id: string;
}

const FileUploader = ({ onFilesChange, showToast, disabled = false }: FileUploaderProps) => {
  const [imageFiles, setImageFiles] = useState<FilePreview[]>([]);
  const [videoFiles, setVideoFiles] = useState<FilePreview[]>([]);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const uploadPeriodStatus = getUploadPeriodStatus();

  const handleFileSelect = useCallback(
    (files: FileList | null, isVideo: boolean) => {
      if (!files || files.length === 0) return;

      // 업로드 기간 체크
      if (!uploadPeriodStatus.canUpload) {
        showToast(uploadPeriodStatus.message!);
        return;
      }

      const newFiles: FilePreview[] = [];
      const currentCount = isVideo ? videoFiles.length : imageFiles.length;
      const maxCount = isVideo ? MAX_VIDEOS_PER_USER : MAX_IMAGES_PER_USER;

      for (let i = 0; i < files.length; i++) {
        const file = files[i];

        // 파일 형식 검증
        const typeValidation = validateFileType(file);
        if (!typeValidation.valid) {
          showToast(typeValidation.message!);
          continue;
        }

        // 파일이 요청한 타입과 일치하는지 확인
        if (isVideo && !isVideoFile(file)) {
          showToast('영상 파일만 선택해주세요.');
          continue;
        }
        if (!isVideo && !isImageFile(file)) {
          showToast('이미지 파일만 선택해주세요.');
          continue;
        }

        // 파일 크기 검증
        const sizeValidation = validateFileSize(file);
        if (!sizeValidation.valid) {
          showToast(sizeValidation.message!);
          continue;
        }

        // 개수 제한 확인
        if (currentCount + newFiles.length >= maxCount) {
          const countValidation = validateFileCount(
            imageFiles.length,
            videoFiles.length,
            isVideo ? 0 : newFiles.length + 1,
            isVideo ? newFiles.length + 1 : 0
          );
          if (!countValidation.valid) {
            showToast(countValidation.message!);
            break;
          }
        }

        // 미리보기 URL 생성
        const preview = URL.createObjectURL(file);
        newFiles.push({
          file,
          preview,
          id: `${Date.now()}-${i}-${file.name}`,
        });
      }

      if (newFiles.length > 0) {
        if (isVideo) {
          const updated = [...videoFiles, ...newFiles];
          setVideoFiles(updated);
          onFilesChange(
            imageFiles.map((f) => f.file),
            updated.map((f) => f.file)
          );
        } else {
          const updated = [...imageFiles, ...newFiles];
          setImageFiles(updated);
          onFilesChange(
            updated.map((f) => f.file),
            videoFiles.map((f) => f.file)
          );
        }
      }
    },
    [imageFiles, videoFiles, onFilesChange, showToast, uploadPeriodStatus]
  );

  const removeFile = useCallback(
    (id: string, isVideo: boolean) => {
      if (isVideo) {
        const updated = videoFiles.filter((f) => f.id !== id);
        // 미리보기 URL 해제
        const removed = videoFiles.find((f) => f.id === id);
        if (removed) URL.revokeObjectURL(removed.preview);
        setVideoFiles(updated);
        onFilesChange(
          imageFiles.map((f) => f.file),
          updated.map((f) => f.file)
        );
      } else {
        const updated = imageFiles.filter((f) => f.id !== id);
        const removed = imageFiles.find((f) => f.id === id);
        if (removed) URL.revokeObjectURL(removed.preview);
        setImageFiles(updated);
        onFilesChange(
          updated.map((f) => f.file),
          videoFiles.map((f) => f.file)
        );
      }
    },
    [imageFiles, videoFiles, onFilesChange]
  );

  const handleImageClick = () => {
    if (!uploadPeriodStatus.canUpload) {
      showToast(uploadPeriodStatus.message!);
      return;
    }
    imageInputRef.current?.click();
  };

  const handleVideoClick = () => {
    if (!uploadPeriodStatus.canUpload) {
      showToast(uploadPeriodStatus.message!);
      return;
    }
    videoInputRef.current?.click();
  };

  return (
    <UploaderWrapper>
      {/* 이미지 업로드 섹션 */}
      <Section>
        <SectionHeader>
          <Camera size={16} />
          <span>사진 첨부</span>
          <CountBadge>
            {imageFiles.length}/{MAX_IMAGES_PER_USER}
          </CountBadge>
        </SectionHeader>
        <SizeHint>최대 10MB/장</SizeHint>

        <PreviewGrid>
          {imageFiles.map((filePreview) => (
            <PreviewItem key={filePreview.id}>
              <PreviewImage src={filePreview.preview} alt="preview" />
              <RemoveButton onClick={() => removeFile(filePreview.id, false)}>
                <X size={12} />
              </RemoveButton>
              <FileSizeLabel>{formatFileSize(filePreview.file.size)}</FileSizeLabel>
            </PreviewItem>
          ))}

          {imageFiles.length < MAX_IMAGES_PER_USER && (
            <AddButton onClick={handleImageClick} disabled={disabled || !uploadPeriodStatus.canUpload}>
              <Plus size={20} />
            </AddButton>
          )}
        </PreviewGrid>

        <HiddenInput
          ref={imageInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => handleFileSelect(e.target.files, false)}
        />
      </Section>

      {/* 영상 업로드 섹션 */}
      <Section>
        <SectionHeader>
          <Video size={16} />
          <span>영상 첨부</span>
          <CountBadge>
            {videoFiles.length}/{MAX_VIDEOS_PER_USER}
          </CountBadge>
        </SectionHeader>
        <SizeHint>최대 100MB/개</SizeHint>

        <PreviewGrid>
          {videoFiles.map((filePreview) => (
            <PreviewItem key={filePreview.id} isVideo>
              <VideoPreview src={filePreview.preview} />
              <RemoveButton onClick={() => removeFile(filePreview.id, true)}>
                <X size={12} />
              </RemoveButton>
              <FileSizeLabel>{formatFileSize(filePreview.file.size)}</FileSizeLabel>
            </PreviewItem>
          ))}

          {videoFiles.length < MAX_VIDEOS_PER_USER && (
            <AddButton onClick={handleVideoClick} disabled={disabled || !uploadPeriodStatus.canUpload}>
              <Plus size={20} />
            </AddButton>
          )}
        </PreviewGrid>

        <HiddenInput
          ref={videoInputRef}
          type="file"
          accept="video/*"
          multiple
          onChange={(e) => handleFileSelect(e.target.files, true)}
        />
      </Section>

      {!uploadPeriodStatus.canUpload && (
        <PeriodNotice>{uploadPeriodStatus.message}</PeriodNotice>
      )}
    </UploaderWrapper>
  );
};

export default FileUploader;

// Styles
const UploaderWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: 'Nanum Myeongjo', serif;
  font-size: 0.8rem;
  color: #1a1a1a;
`;

const CountBadge = styled.span`
  font-size: 0.75rem;
  color: #666;
  margin-left: auto;
`;

const SizeHint = styled.span`
  font-size: 0.7rem;
  color: #999;
`;

const PreviewGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const PreviewItem = styled.div<{ isVideo?: boolean }>`
  position: relative;
  width: ${(props) => (props.isVideo ? '100px' : '60px')};
  height: ${(props) => (props.isVideo ? '75px' : '60px')};
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid #e0e0e0;
`;

const PreviewImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const VideoPreview = styled.video`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const RemoveButton = styled.button`
  position: absolute;
  top: 2px;
  right: 2px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.6);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: white;
  padding: 0;

  &:hover {
    background: rgba(0, 0, 0, 0.8);
  }
`;

const FileSizeLabel = styled.span`
  position: absolute;
  bottom: 2px;
  left: 2px;
  font-size: 0.6rem;
  color: white;
  background: rgba(0, 0, 0, 0.5);
  padding: 1px 4px;
  border-radius: 2px;
`;

const AddButton = styled.button<{ disabled?: boolean }>`
  width: 60px;
  height: 60px;
  border: 1px dashed ${(props) => (props.disabled ? '#ccc' : '#999')};
  border-radius: 4px;
  background: ${(props) => (props.disabled ? '#f5f5f5' : 'transparent')};
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'pointer')};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${(props) => (props.disabled ? '#ccc' : '#999')};
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    border-color: #1a1a1a;
    color: #1a1a1a;
  }
`;

const HiddenInput = styled.input`
  display: none;
`;

const PeriodNotice = styled.div`
  font-size: 0.75rem;
  color: #e74c3c;
  text-align: center;
  padding: 8px;
  background: #fdf2f2;
  border-radius: 4px;
`;
