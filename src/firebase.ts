import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getStorage } from 'firebase/storage';

// TODO: https://firebase.google.com/docs/web/setup?hl=ko
// 가이드에 따라 firebase config를 설정합니다.
const firebaseConfig = {
  apiKey: 'AIzaSyBsMdH45FqfdNdT_eumewH7NL9NgAUPi8M',
  authDomain: 'jj-wedding-invite.firebaseapp.com',
  projectId: 'jj-wedding-invite',
  storageBucket: 'jj-wedding-invite.firebasestorage.app',
  messagingSenderId: '491894414671',
  appId: '1:491894414671:web:48bcf700eecb072b53f93a',
};

export const firebaseApp = initializeApp(firebaseConfig);
export const realtimeDb = getDatabase(firebaseApp);
export const storage = getStorage(firebaseApp);

