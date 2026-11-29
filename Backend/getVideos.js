import { getFirestore, collection, getDocs, query, orderBy } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

export function throwDice(){
  const number = Math.floor(Math.random*); //a number from 0 too l
}

async function importVideoFromFirebase(){
  const db = getFirestore();
  const videoContainer = document.getElementById('content-for-you');

  videoContainer.innerHTML = '<p class="placeholder-text">Loading videos...</p>';

  try{
    const videosRef = collection(db, 'videos');
    const search = query(videosRef, orderBy('', ''));
  }
}
