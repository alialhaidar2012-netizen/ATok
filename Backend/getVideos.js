import { getFirestore, collection, getDocs, query, orderBy } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import {combinations,totalWeight} from './Algorithm.js';
import{options} from './categories.js';
import{showVideo} from '../forYou.js';
export function getCategory(){
  const randomNumber = Math.floor(Math.random() * totalWeight); //a number from 0 too 99999

  let currentSum = 0;
  
  for(let i=0; i< combinations.length; i++){
    const combo = combinations[i];
    const weight = weights[combo]; //the weight of an category

    if (randomNumber >= currentSum && randomNumber < (currentSum + weight)){  //is the number in the range
      return combo;
    }
    currentSum += weight;
  }
  importVideoFromFirebase();
}

async function importVideoFromFirebase(){
  const db = getFirestore();
  const videoContainer = document.getElementById('content-for-you');

  videoContainer.innerHTML = '<p class="placeholder-text">Loading videos...</p>';

  try{
    const videosRef = collection(db, 'videos');
    const search = query(videosRef, orderBy('combo', 'desc'));
    const searchResult = await getDocs(search);

    showVideo(searchResult);
  }catch(error){
    console.error('Error by loading the video:', error);
  }
}
