import { getFirestore, collection, getDocs, query, orderBy } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import {combinations, weight, totalWeights} from './Algorithm.js';
import{options} from './categories.js';

export function throwDice(){
  const number = Math.floor(Math.random*100000); //a number from 0 too 99999

  let lastSum = 0;
  for(let i=0; i<combinations.length; i++){
    lastSum += weight;
  }
  importVideoFromFirebase();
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
