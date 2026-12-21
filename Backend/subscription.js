import { getFirestore, doc, getDoc, collection, where, query, getDocs, updateDocs, orderBy } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import { auth } from './firebase.js';
import { renderVideoList } from '../Frontend/showVideo.js';

const db = getFirestore();

export async function isSubscribed(creatorId){
  const currentUser = auth.currentUser; // this is written in every function so that it is updated every time
  
  const userSnap = await getDoc(doc(db, 'users', currentUser.uid));
  if(!userSnap.exists()) return false;

  const subs = userSnap.data().subscriptions || [];
  return subs.includes(creatorId); //log the creatorId
}

export async function toggleSubscription(creatorId, userId){
  const currentUser = auth.currentUser; // this is written in every function so that it is updated every time
  
  const userRef =  doc(db, 'users', currentUser.uid);
  const userSnap = await getDoc(userRef);

  let subs = userSnap.data().subscriptions || [];
  let subscribed;

  if (subs.includes(creatorId)){  //if the given creatorId from the button onclick is already included unsubscribe this creatorId
    subs = subs.filter(id => id !== creatorId);
    subscribed = false
  }else{
    subs.push(creatorId);
    subscribed = true;
  }
  await updateDoc(userRef, {subscriptions: subs});
  
  return subscriptions;
}

async function getTheSubscribedCreators(){
  const currentUser = auth.currentUser; // this is written in every function so that it is updated every time
  
  if(currentUser){
    const userSnap = await getDoc(doc(db, 'users', currentUser.uid));  //it is better to get the UID and not the username because two users can have the same username
    
    if(!userSnap.exists()) return [];
    
      const subs = userSnap.data().subscriptions || [];

      const creators = await Promise.all( // Promise.all is better than await because it makes all its work concurrently 
        subs.map(async (uid) => {              // map goes through all promises in the array an for every promise it applies a function and gives us an array in the same length
          const snap = await getDoc(doc(db, 'users', uid));
          if(!snap.exists()) return;
          return{ uid, username: snap.data().username };
        })
      );

      const validCreators = creators.filter(Boolean); // filter only takes the elments where the function(Boolean) is true => without filter you would see null for the deleted users
                                       // Boolean has been written without "()" at the end because that would invoke immediately and gives us false because it'd be Boolean(undefinded)
    makeButtonsWithCreatorsNames(validCreators);
  }else{
    console.log("No current User found")
    return;
  }
}

function makeButtonsWithCreatorsNames(creators){
  const container = document.getElementById('subscribed-creators-list');

  container.innerHTML = '';
  for(let i=0; i < creators.length; i++){
    
    const creator = creators[i];
    
    const button = document.createElement("button");
    button.className = "creator-card";
    button.textContent = `${creator.username}`;

    button.onclick = () => {
      showCreatorsVideos(creator.uid, creator.username);
    }
    container.appendChild(button);
  }  
} 

async function showCreatorsVideos(creatorUid, creatorUsername){
  const list = document.getElementById('subscribed-creators-list');
  const view = document.getElementById('creator-videos-view');
  const container = document.getElementById('creator-videos-container');
  const name = document.getElementById('creator-view-name');

  if(list) list.style.display = 'none';
  if(view) view.style.display = 'flex';
  if (name) name.textContent = `${creatorUsername}`;
  if(container) container.innerHTML = '<p class="placeholder-text">Loading videos...</p>';
  
  try{
    const videosRef = collection(db, 'videos');
    
    const search = query(
      videosRef,
      where('userId', '==', creatorUid),  
      orderBy('createdAt', 'desc') //sort after when you created it
    );
    
    const searchResult = await getDoc(search);

    renderVideoList(searchResult, 'creator-videos-container');
    
  }catch(error){
    
    console.error('Error by loading the video:', error);
    container.innerHTML = ' <p class="placeholder-text">Erro by loading videos</p>';
  }
}

getTheSubscribedCreators();
