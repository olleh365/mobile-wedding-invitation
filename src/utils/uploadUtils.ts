import { ref, uploadBytesResumable, getDownloadURL, UploadTask } from 'firebase/storage';
import { storage } from '../firebase';

// 파일 크기 제한 (바이트)
export const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB
export const MAX_VIDEO_SIZE = 100 * 1024 * 1024; // 100MB

// 업로드 개수 제한
export const MAX_IMAGES_PER_USER = 20;
export const MAX_VIDEOS_PER_USER = 5;

// 업로드 기간 (한국 시간 기준)
export const WEDDING_DATE = new Date('2026-02-01T00:00:00+09:00');
export const UPLOAD_END_DATE = new Date('2026-02-08T23:59:59+09:00'); // D+7

// 허용 파일 형식
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/heic', 'image/heif'];
export const ALLOWED_VIDEO_TYPES = ['video/mp4', 'video/quicktime', 'video/x-msvideo', 'video/webm', 'video/mov'];

/**
 * 파일이 이미지인지 확인
 */
export const isImageFile = (file: File): boolean => {
  return file.type.startsWith('image/');
};

/**
 * 파일이 영상인지 확인
 */
export const isVideoFile = (file: File): boolean => {
  return file.type.startsWith('video/');
};

/**
 * 파일 크기 검증
 */
export const validateFileSize = (file: File): { valid: boolean; message?: string } => {
  const isVideo = isVideoFile(file);
  const maxSize = isVideo ? MAX_VIDEO_SIZE : MAX_IMAGE_SIZE;
  const sizeLabel = isVideo ? '100MB' : '10MB';
  const typeLabel = isVideo ? '영상' : '이미지';

  if (file.size > maxSize) {
    return {
      valid: false,
      message: `${typeLabel} 파일은 ${sizeLabel} 이하만 업로드 가능합니다.`,
    };
  }
  return { valid: true };
};

/**
 * 파일 개수 검증
 */
export const validateFileCount = (
  currentImageCount: number,
  currentVideoCount: number,
  newImages: number,
  newVideos: number
): { valid: boolean; message?: string } => {
  if (currentImageCount + newImages > MAX_IMAGES_PER_USER) {
    return {
      valid: false,
      message: `사진은 최대 ${MAX_IMAGES_PER_USER}장까지 업로드 가능합니다.`,
    };
  }
  if (currentVideoCount + newVideos > MAX_VIDEOS_PER_USER) {
    return {
      valid: false,
      message: `영상은 최대 ${MAX_VIDEOS_PER_USER}개까지 업로드 가능합니다.`,
    };
  }
  return { valid: true };
};

/**
 * 업로드 기간 상태 반환
 */
export const getUploadPeriodStatus = (): { canUpload: boolean; message?: string } => {
  const now = new Date();

  // if (now < WEDDING_DATE) {
  //   return {
  //     canUpload: false,
  //     message: '사진과 영상은 예식날부터 업로드 가능합니다',
  //   };
  // }

  if (now > UPLOAD_END_DATE) {
    return {
      canUpload: false,
      message: '업로드 기간이 종료되었습니다',
    };
  }

  return { canUpload: true };
};

/**
 * 파일 형식 검증
 */
export const validateFileType = (file: File): { valid: boolean; message?: string } => {
  const isImage = isImageFile(file);
  const isVideo = isVideoFile(file);

  if (!isImage && !isVideo) {
    return {
      valid: false,
      message: '이미지 또는 영상 파일만 업로드 가능합니다.',
    };
  }

  if (isImage && !ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      message: '지원하지 않는 이미지 형식입니다. (jpg, png, gif, webp, heic 지원)',
    };
  }

  if (isVideo && !ALLOWED_VIDEO_TYPES.includes(file.type)) {
    return {
      valid: false,
      message: '지원하지 않는 영상 형식입니다. (mp4, mov, avi, webm 지원)',
    };
  }

  return { valid: true };
};

/**
 * 파일을 Firebase Storage에 업로드
 */
export const uploadFileToStorage = (
  file: File,
  guestName: string,
  onProgress?: (progress: number) => void
): { uploadTask: UploadTask; getUrl: () => Promise<string> } => {
  // 파일명 생성: guestbook/{guestName}/{timestamp}_{filename}
  const timestamp = Date.now();
  const sanitizedGuestName = guestName.replace(/[^a-zA-Z0-9가-힣]/g, '_');
  const fileType = isVideoFile(file) ? 'videos' : 'images';
  const storagePath = `guestbook/${sanitizedGuestName}/${fileType}/${timestamp}_${file.name}`;
  
  const storageRef = ref(storage, storagePath);
  const uploadTask = uploadBytesResumable(storageRef, file);

  // 진행률 모니터링
  if (onProgress) {
    uploadTask.on('state_changed', (snapshot) => {
      const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
      onProgress(progress);
    });
  }

  const getUrl = async (): Promise<string> => {
    await uploadTask;
    return getDownloadURL(storageRef);
  };

  return { uploadTask, getUrl };
};

/**
 * 여러 파일 업로드
 */
export const uploadMultipleFiles = async (
  files: File[],
  guestName: string,
  onProgress?: (fileIndex: number, progress: number) => void,
  onFileComplete?: (fileIndex: number, url: string) => void
): Promise<string[]> => {
  const urls: string[] = [];

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const { uploadTask, getUrl } = uploadFileToStorage(
      file,
      guestName,
      onProgress ? (progress) => onProgress(i, progress) : undefined
    );

    try {
      await uploadTask;
      const url = await getUrl();
      urls.push(url);
      if (onFileComplete) {
        onFileComplete(i, url);
      }
    } catch (error) {
      // 스토리지 용량 초과 등의 에러 처리
      if (error instanceof Error) {
        if (error.message.includes('quota') || error.message.includes('storage')) {
          throw new Error('죄송합니다. 현재 클라우드 저장소가 가득 차서 업로드할 수 없습니다.');
        }
      }
      throw error;
    }
  }

  return urls;
};

/**
 * 파일 크기를 사람이 읽기 쉬운 형식으로 변환
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};
