import { updateWeights } from '../Backend/Algorithm.js';
import { showVideo } from 'showVideo.js';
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

  slot.appendChild(button);

  const wrapper = clone.querySelector('.search-video-wrapper');
  if(wrapper) setupReactionButtons(wrapper, videoData);
  return clone;
}

function setupReactionButtons(scope, videoData){
  const { category, subCategories =[], userId} = videoData;  //get it from video Data
                                                             // =[] means it is an Array
  const allCategories = subCategories.length > 
    ? category+'.'+subCategories.join('.')
    : category;

  //they are made once in index.html in interest to reach a better performance
  const likeBtn = scope.querySelector('.like-btn');  
  const dislikeBtn = scope.querySelector('.dislike-btn');  
  const suscrBtn = scope.querySelector('.suscribe-btn');

  likeBtn.classList.remove('active');  
  dislikeBtn.classList.remove('active');  
  suscrBtn.classList.remove('active');  
  
  likeBtn.onclick = () => {
    console.log(`Like for ${allCategories} pushed!`);

    likeBtn.classList.toggle('active', sub);   //it changes the class of the button so that you see the filled icon
    updateWeights(allCategories, 'like');
  }  
  dislikeBtn.onclick = () => {
    console.log(`Dislike for ${allCategories} pushed!`);

    dislikeBtn.classList.toggle('active', sub);   //it changes the class of the button so that you see the filled icon
    updateWeights(allCategories, 'dislike');
  }
  suscrBtn.onclick = () => {
    console.log(`Suscribe for 'user' and ${allCategories} pushed!`); //later I will made this button to work
    suscrBtn.classList.toggle('active', sub);   //it changes the class of the button so that you see the filled icon
    updateWeights(allCategories, 'suscribe');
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
  const categoryEl = document.getElementById('video-category');
  if (categoryEl) categoryEl.textContent = videoData.category;

  // Buttons einmalig in den Player-Slot klonen, dann verdrahten
  initReactionButtons();
  const playerContainer = document.getElementById('video-player-container');
  setupReactionButtons(playerContainer, videoData);
}

initReactionButtons();
