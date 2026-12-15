import { getFirestore, doc, getDoc, updateDoc, collection, query, where, getDocs } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import { auth } from '../Backend/firebase.js';

const creatorsList = document.getElementById('subscribed-creators-list');
const creatorVideosView = document.getElementById('creator-videos-view');
const creatorVideosContainer = document.getElementById('creator-videos-container');
const backToCreatorsBtn = document.getElementById('back-to-creators-btn');
const creatorViewName = document.getElementById('creator-view-name');
const template = document.getElementById('search-result-template');  //we use the same template like in the search

const currentUser = auth.getFirestore();

async function getTheSubscribedCreators(creatorId){
  if(currentUser){
    const db = getFirestore();
    const userSnap = await getDoc(doc(db, 'users', currentUser.uid));
    
    if(userSnap.exists()) return;
    
      const subs = userSnap.data().subscriptions || [];
      return subs.includes(creatorId);
    
    if(subs !== false){ //search only if there are any uids
      
    }
    
  }else{
    console.log("No current User found")
    return;
  }
}

async function toggleSubscription(creatorId){
}
