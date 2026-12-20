import { getFirestore, collection, query, where, getDocs, orderBy } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import { showVideo} from '../Frontend/showVideo.js'

const searchInput = document.getElementById('search-input');
const resultContainer = document.getElementById('resultContainer');
const template = document.getElementById('search-result-template');

function getSearchWords(){
if(searchInput){
  searchInput.addEventListener('input', async (event) => {
    const searchTerm = event.target.value.trim();  //take the value without taking the blanks at the beginnig and the end

    if(searchTerm === '') {
      resultContainer.innerHTML = '';
      return;
    }
  initSearch(searchTerm);
  });
 }
}

async function initSearch(searchTerm){
  const db = getFirestore();
  const videosRef = collection(db, 'videos');

  try{
    const q = query(
      videosRef,
      where('searchTitle', '>=', searchTerm),
      where('searchTitle', '<=', searchTerm + '\uf8ff'),
      orderBy('searchedTitle')
    );

    const querySnapshot = await getDocs(q);

    resultContainer.innerHTML = '';

    if(querySnapshot.empty){
      resultContainer.innerHTML = '<p style ="color: #888;">No Videos found.</p>'
      return;
    }
    showSearchResults(querySnapshot);  
  }catch(error){
    console.error("search error:", error);
    resultContainer.innerHTML = '<p style ="color: #888;">No Videos found.</p>'
  }
}
getSearchWords();

showVideo();
