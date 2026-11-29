import { doc, getDoc, onSnapshot } from 'https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js';
import { db } from './firebase_auth.js';

function UpdateUnreadMsgBadge(unreadBadge, counterToRead, chatId){
  console.log('running UpdateUnreadMsgBadge');

  const parentDocRef = doc(db, `chats/${chatId}/unreadMsgCounters/${counterToRead}`);

  const unsubscribe = onSnapshot(parentDocRef, (docSnap) => {
    if (docSnap.exists()) {
       const count = docSnap.get("counter") || 0;
       unreadBadge.textContent = count;
       if (count === 0)'{
         unreadBadge.style.visibility = "hidden";
       }
    }
    else {
       unreadBadge.textContent = 0;
       unreadBadge.style.visibility = "hidden";
    }
  }, (error) => {
    console.error("UpdateUnreadMsgBadge listener failed:", error.code, error.message);
   });
  console.log('ran UpdateUnreadMsgBadge');
}

export { UpdateUnreadMsgBadge };