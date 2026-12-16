import { getFirestore, doc, getDoc, updateDoc, collection, where, query, getDocs } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import { auth } from '../Backend/firebase.js';

const container = document.getElementById('subscribed-creators-list');
const creatorVideosView = document.getElementById('creator-videos-view');
const creatorVideosContainer = document.getElementById('creator-videos-container');
const backToCreatorsBtn = document.getElementById('back-to-creators-btn');
const creatorViewName = document.getElementById('creator-view-name');
const template = document.getElementById('search-result-template');  //we use the same template like in the search

const currentUser = auth.getFirestore();
const db = getFirestore();

async function getTheSubscribedCreators(creatorId){
  if(currentUser){
    const userSnap = await getDoc(doc(db, 'users', currentUser.uid));  //it is better to get the UID and not the username because two users can have the same username
    
    if(!userSnap.exists()) return [];
    
      const subs = userSnap.data().subscriptions || [];

      const creator = await Promise.all( // Promise.all is better than await because it makes all its work concurrently 
        subs.map(async (uid) => {              // map goes through all promises in the array an for every promise it applies a function and gives us an array in the same length
          const snap = await getDoc(doc(db, 'users', uid));
          if(!snap.exists()) return;
          return{ uid, username: snap.data().username };
        })
      );

      return creators.filter(Boolean); // filter only takes the elments where the function(Boolean) is true => without filter you would see null for the deleted users
                                       // Boolean has been written without "()" at the end because that would invoke immediately and gives us false because it'd be Boolean(undefinded)
    makeButtonsWIthCreatorsNames(creator);
  }else{
    console.log("No current User found")
    return;
  }
}

function makeButtonsWithCreatorsNames(creator){
  for(let i=0; i < creators.length; i++){
    
    const creator = creators[i];
    
    const button = document.createElement("button");
    button.className = "creator-card";
    button.textContent = `${creator.username}`;

    button.onclick = () => {
      showCreatorsVideos(creator.uid, creator.username);
    }
    container.appendChild("button");
  }  
} 

async function showCreatorsVideos(creatorUid, creatorUsername){
  try{
    const videosRef = collection(db, 'videos');
    
    const search = query(
      videosRef,
      where('paths', '==',creatorUid),  
      orderBy('createdAt', 'desc')
    );
    
    const searchResult = await getDocs(search);

    showVideo(searchResult);
  }catch(error){
    console.error('Error by loading the video:', error);
  }
}

getTheSubscribedCreators(creatorId);
