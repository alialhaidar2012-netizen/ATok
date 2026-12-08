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
  likeBtn.onclick = () => {
    console.log(`Like for ${allCategories} pushed!`);
    updateWeights(allCategories, 'like');
  }
  const dislikeBtn = document.getElementById('dislike-btn');
  dislikeBtn.onclick = () => {
    console.log(`Dislike for ${allCategories} pushed!`);
    updateWeights(allCategories, 'dislike');
  }
}
