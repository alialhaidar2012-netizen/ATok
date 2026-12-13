import { getFirestore, collection, query, where, getDocs, orderBy } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

const searchInput = document.getElementById('search-input');
const resultContainer = document.getElementById('search-results');
resultContainer.id="resultContainer";

function getSearchWords(){
if(searchInput){
  searchInput.addEventListener('input', async (event) => {
    const searchTerm = event.target.value.trim();  //take the value without taking the blanks at the beginnig and the end

    if(searchTerm === '') {
      resultContainer.innerHTML = '';
      return;
    }
  });

  initSearch(searchTerm);
}
}

async function initSearch(searchedTitle){
  const db = getFirestore();
  const videosRef = collection(db, 'videos');

  try{
    const q = query(
      videosRef,
      where('searchedTitle', '>=', searchTerm),
      where('searchedTitle', '<=', searchTerm + '\uf8ff'),
      orderBy('searchedTitle')
    );

    const querySnapshot = await getDocs(q);

    resultsContainer.innerHTML = '';

    if(querySnapshot.empty){
      resultsConatiner.innerHTML = '<p style ="color: #888;">No Videos found.</p>'
      return;
    }
  }catch(error){
    console.error("search error:", error);
    resultsConatiner.innerHTML = '<p style ="color: #888;">No Videos found.</p>'
  }
    showSearchResults(querySnapshot);  
}

function showSearchResults(result){
const resultContainer = document.getElementById("resultContainer");
  querySnapshot.forEach((doc) => {
    const videoData = doc.data();

    const clone = template.content.cloneNode(true);

    const videoElement = 
      clone.querySelector('.search-video');
    videoElement.src= videoData.url

    clone.querySelector('.search-username').textContent = `@${videoData.username || 'anonym'}`;
    clone.querySelector('.search-meta').textContent = `${videoData.name}`;

    resultsContainer.appendChild(clone);
  });
}

getSearchWords();
