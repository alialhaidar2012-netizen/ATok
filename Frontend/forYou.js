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
