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
}
}

async function initSearch(){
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
    showSearchResults(querySnapshot);
  }catch(error){
    
  }
}

function showSearchResults(result){
  querySnapshot.forEach((doc) => {
    const videoData = doc.data();

    const resultContainer = document.getElementById("resultContainer");
    resultContainer.innerHTML = videoData;
  });
}
