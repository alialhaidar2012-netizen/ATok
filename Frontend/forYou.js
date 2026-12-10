import{updateWeights} from '../Backend/Algorithm.js';

export function showVideo(querySnapshot){
  if(!querySnapshot.empty){
    //take the first video
    const doc =  querySnapshot.docs[0];
    const videoData = doc.data();

    const videoElement = document.getElementById('main-video');
    videoElement.src = videoData.url;
    videoElement.play();
    
    videoInfo(videoData);
  }else{
    console.log('No videos found');
  }
}

function videoInfo(videoData){
  const infoElement = document.getElementById('video-info');
  infoElement.innerHTML = `<p><strong>${videoData.username || 'anonym'}</strong></p>`;
  document.getElementById('video-category').textContent = videoData.category;

  setupReactionButtons(videoData.category, videoData.subCategories);
}

function setupReactionButtons(category, subCategories){
  const allCategories = subCategories.length > 0
    ? category+'.'+subCategories.join('.')
    : category;

  //they are made once in index.html in interest to reach a better performance
  const likeBtn = document.getElementById('like-btn');  
  const likeOutline = likeBtn.querySelector('.icon-outline');
  const likeFilled = likeBtn.querySelector('.icon-filled');

  const dislikeBtn = document.getElementById('dislike-btn');  
  const dislikeOutline = dislikeBtn.querySelector('.icon-outline');
  const dislikeFilled = dislikeBtn.querySelector('.icon-filled');
  
  const suscrBtn = document.getElementById('suscribe-btn');  
  const suscrOutline = suscrBtn.querySelector('.icon-outline');
  const suscrFilled = suscrBtn.querySelector('.icon-filled');
  
  likeBtn.onclick = () => {
    console.log(`Like for ${allCategories} pushed!`);

    if(likeOutline.style.display === 'none'){ //if it is already clicked the like is removed
      likeOutline.style.display = 'block';
      likeFilled.style.display = 'none';
    }else {
      likeOutline.style.display = 'none';
      likeFilled.style.display = 'block';
    }
    updateWeights(allCategories, 'like');
  }
  
  const dislikeBtn = document.getElementById('dislike-btn');
  
  dislikeBtn.onclick = () => {
    console.log(`Dislike for ${allCategories} pushed!`);

    if(dislikeOutline.style.display === 'none'){ //if it is already clicked the like is removed
      dislikeOutline.style.display = 'block';
      dislikeFilled.style.display = 'none';
    }else {
      dislikeOutline.style.display = 'none';
      dislikeFilled.style.display = 'block';
    }
    updateWeights(allCategories, 'dislike');
  }
  suscribeBtn.onclick = () => {
    console.log(`Suscribe for 'user' and ${allCategories} pushed!`); //later I will made this button to work
    
    if(suscrOutline.style.display === 'none'){ //if it is already clicked the like is removed
      suscrOutline.style.display = 'block';
      suscrFilled.style.display = 'none';
    }else {
      suscrOutline.style.display = 'none';
      suscrFilled.style.display = 'block';
    }
    updateWeights(allCategories, 'suscribe');
  }
}
