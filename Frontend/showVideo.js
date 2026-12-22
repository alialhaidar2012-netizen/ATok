import { updateWeights } from '../Backend/Algorithm.js';
import { toggleSubscription, isSubscribed} from '../Backend/subscription.js';

export function createActionButtons(){
  const template = document.getElementById('action-buttons-template');
  if(!template){
    console.warn('Template for the buttons is missing');
    return null;
  }else{
    return template.content.cloneNode(true);    //the parameter true makes it copy the class, the attribute, the text, etc.
  }
}

export function initReactionButtons(){ 
 const slot = document.getElementById('player-actions-slot');
  if(slot && slot.children.length === 0) {   //if the buttons are already build in  
    const buttons = createActionButtons();
    slot.appendChild(buttons);
  }else{
    return; 
  }
}

function createVideoCard(videoData, template){
  const clone = template.content.cloneNode(true);

  const videoElement = clone.querySelector('.search-video');
  if(videoElement) videoElement.src = videoData.url;

  const usernameOfCreator = clone.querySelector('.search-meta');
  usernameOfCreator.textContent = `${videoData.username || 'anonym'}`;

  const slot = clone.querySelector('.card-actions-slot');
  const reactionButtons = createActionButtons();

  slot.appendChild(reactionButtons);

  const wrapper = clone.querySelector('.search-video-wrapper');
  if(wrapper) setupReactionButtons(wrapper, videoData);
  return clone;
}

async function setupReactionButtons(scope, videoData){
  const { category, subCategories =[], userId} = videoData;  //get it from video Data
                                                             // =[] means it is an Array
  const allCategories = subCategories.length > 0
    ? category+'.'+subCategories.join('.')
    : category;

  //they are made once in index.html in interest to reach a better performance
  const likeBtn = scope.querySelector('.like-btn');  
  const dislikeBtn = scope.querySelector('.dislike-btn');  
  const subscrBtn = scope.querySelector('.subscribe-btn');

   
  if(typeof likeBtn !== 'undefined'){
  likeBtn.classList.remove('active');
    
  likeBtn.onclick = () => {
    console.log(`Like for ${allCategories} pushed!`);

    likeBtn.classList.toggle('active');   //it changes the class of the button so that you see the filled icon
    updateWeights(allCategories, 'like');
    }  
  }

  if(typeof dislikeBtn !== 'undefined'){
  dislikeBtn.classList.remove('active');
  
  dislikeBtn.onclick = () => {
    console.log(`Dislike for ${allCategories} pushed!`);

    dislikeBtn.classList.toggle('active');   //it changes the class of the button so that you see the filled icon
    updateWeights(allCategories, 'dislike');
    }
  }

  if(typeof subscrBtn !== 'undefined'){
  subscrBtn.classList.remove('active');

    if(typeof userId !== 'undefined'){
      const isSub = await isSubscribed(userId);
      subscrBtn.classList.toggle('active', isSub);
      }
  subscrBtn.onclick = async () => {
    const result = await toggleSubscription(userId);
    subscrBtn.classList.toggle('active', result);   //it changes the class of the button so that you see the filled icon
    };
  }
}
export function renderVideoList(querySnapshot, containerId, templateId = 'search-result-template') {
  const container = document.getElementById(containerId);
  const template = document.getElementById(templateId);

  if (!container || !template) return;

  container.innerHTML = '';

  if (!querySnapshot || querySnapshot.empty) {
    container.innerHTML = '<p style="color: #888;">No Videos found.</p>';
    return;
  }

  querySnapshot.forEach(doc => {
    container.appendChild(createVideoCard(doc.data(), template));
  });
}

export function showVideo(querySnapshot) {
  if (!querySnapshot || querySnapshot.empty) {
    console.log('No videos found');
    return;
  }

  const videoData = querySnapshot.docs[0].data();

  const videoElement = document.getElementById('main-video');
  videoElement.src = videoData.url;
  videoElement.play();

  const infoElement = document.getElementById('video-info');
  if (infoElement) {
    infoElement.innerHTML = `<p><strong>${videoData.username || 'anonym'}</strong></p>`;
  }
  const category = document.getElementById('video-category');
  if (category) category.textContent = videoData.category;

  // Buttons einmalig in den Player-Slot klonen, dann verdrahten
  initReactionButtons();
  const playerContainer = document.getElementById('video-player-container');
  setupReactionButtons(playerContainer, videoData);
}

initReactionButtons();
