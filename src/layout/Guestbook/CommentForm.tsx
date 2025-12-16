import { useState } from 'react';
import styled from '@emotion/styled';
// import { push, ref, serverTimestamp } from 'firebase/database';
// import { realtimeDb } from '../../firebase.ts';

// TODO: 방명록 기능 사용시, realtime db에 guestbook 추가
// const guestbookRef = ref(realtimeDb, 'guestbook');

const CommentForm = () => {
  const [name, setName] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (!name || !message) {
      alert('이름과 메시지를 채워주세요. 🥹');
    } else {
      e.preventDefault();
      // TODO: 이름, 메시지, 생성시간, 작성날짜 저장.
      // const guestbookMessage = {
      //   sender: name,
      //   message: message,
      //   createdAt: serverTimestamp(),
      //   date: new Date().toLocaleString(),
      // };
      // void push(guestbookRef, guestbookMessage);
      //
      // alert('메시지를 보냈습니다. 💌');
      setName('');
      setMessage('');
    }
  };

  return (
    <FormWrapper onSubmit={handleSubmit}>
      <NameInput
        placeholder="이름"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <MessageInput
        placeholder="메시지"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <SubmitButton type="submit">등록</SubmitButton>
    </FormWrapper>
  );
};

// 모노크롬 미니멀 폼 스타일
const FormWrapper = styled.form`
  display: flex;
  flex-direction: column;
  gap: 8px;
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
`;

const SubmitButton = styled.button`
  width: 100%;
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

  &:hover {
    background-color: #1a1a1a;
    color: #ffffff;
  }
`;
export default CommentForm;
