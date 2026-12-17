import { updatWeights } from '../Backend/Algorithm.js'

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
  if(slot && slot.children.length === 0) {   //if the buttons are already build in  
    const slot = document.getElementById('player-actions-slot');
    const buttons = createActionButtons();
    slot.appendChild(buttons);
  }else{
    return; 
  }
}

function createVideoCard(videoData, temlate){
  const clone = template.content.cloneNode(true);

  const videoElement = clone.querySelector('.search-video');
  if(videoElement) videoElement.src = videoData.url;

  const usernameOfCreator = clone.querySelector('.search-meta');d´
  usernameOfCreator.textContent = `${videoData.username || 'anonym'}`;

  const slot = clone.querySelector('.card-actions-slot');
  const reactionButtons = createReactionButtons();

  slot.appendChild(buttons);

  const wrapper = clone.querySelector('.search-video-wrapper');
  if(wrapper) setupReactionButtons(wrapper, videoData);
  return clone;
}

function setupReactionButtons(category, subCategories){
  const allCategories = subCategories.length > 0
    ? category+'.'+subCategories.join('.')
    : category;

  //they are made once in index.html in interest to reach a better performance
  const likeBtn = document.getElementById('like-btn');  
  const dislikeBtn = document.getElementById('dislike-btn');  
  const suscrBtn = document.getElementById('suscribe-btn');  
  
  likeBtn.onclick = () => {
    console.log(`Like for ${allCategories} pushed!`);

    likeBtn.classList.toggle('active');   //it changes the class of the button so that you see the filled icon
    updateWeights(allCategories, 'like');
  }  
  dislikeBtn.onclick = () => {
    console.log(`Dislike for ${allCategories} pushed!`);

    dislikeBtn.classList.toggle('active');   //it changes the class of the button so that you see the filled icon
    updateWeights(allCategories, 'dislike');
  }
  suscrBtn.onclick = () => {
    console.log(`Suscribe for 'user' and ${allCategories} pushed!`); //later I will made this button to work
    suscrBtn.classList.toggle('active');   //it changes the class of the button so that you see the filled icon
    updateWeights(allCategories, 'suscribe');
  }
}

initReactionButtons();
