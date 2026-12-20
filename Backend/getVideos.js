import { getFirestore, collection, getDocs, query, orderBy, where } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import {combinations,weights, totalWeight} from './Algorithm.js';
import{showVideo} from '../showVideo.js';

export function getCategory(){
  const randomNumber = Math.floor(Math.random() * totalWeight);

  let currentSum = 0;
  
  for(let i=0; i< combinations.length; i++){
    const combo = combinations[i];
    const weight = weights[combo]; //the weight of an category

    if (randomNumber >= currentSum && randomNumber < (currentSum + weight)){  //is the number in the range
      importVideoFromFirebase(combo);
      return combo;
    }
    currentSum += weight;
  }
}

async function importVideoFromFirebase(combo){
  const db = getFirestore();

  try{
    const videosRef = collection(db, 'videos');
    
    const search = query(
      videosRef,
      where('paths', 'array-contains', combo),  
      orderBy('createdAt', 'desc')
    );
    
    const searchResult = await getDocs(search);

    showVideo(searchResult);
  }catch(error){
    console.error('Error by loading the video:', error);
  }
}
