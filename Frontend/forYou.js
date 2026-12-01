export function showVideo(querySnapshot){
  if(!querySnapshot.empty){
    //take the first video
    const doc =  querySnapshot.docs[0];
    const videoData = doc.data();

    const videoElement = document.getElementById('main-video');
    videoElement.src = videoData.url;
    videoElement.play();
    showVideoInfo();
  }else{
    console.log('No videos found');
  }
}

function showVideoInfo(){
  const infoElement = document.getElementById('video-info');
  infoElement.innerHTML = `<p><strong>${videoData.username || 'anonym'}</strong></p>`;
  document.getElementById('video-category').textContent = videoData.category;

  setupReactionButtons(videoData.category, videoData.subCategory);
}

function setupReactionButtons(category, subCategories){
  const allCategories = category.subCategories;
  //they are made once in index.html in interest to reach a better performance
  const likeBtn = document.getElementById('like-btn');
  const dislikeBtn = document.getElementById('like-btn');
  
  likeBtn.onclick = () => {
    console.log(`Like for ${category} pushed!`);
    //updateWeight(allCategories);
  }
  dislikeBtn.onclick = () => {
    console.log(`Dislike for ${category} pushed!`);
    //updateWeight(allCategories);
  }
}
