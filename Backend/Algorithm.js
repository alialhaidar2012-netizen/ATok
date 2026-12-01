import{options} from './categories.js';
import { getFirestore, doc, getDoc, setDoc } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import { auth } from './firebase.js'; //get who is the current user

export const combinations = [];
export const weights = {};
export let totalWeight = 0;

function collectAllCombinations(){
//goes throw all combinations e.g. fashion.men.shoes fashion.men.shirts

  options.forEach(categoryBlock => {
    const mainCategory = categoryBlock[0][0];
    
    const subLevels = categoryBlock.slice(1);
    
    if (subLevels.length === 0){
      combinations.push(mainCategory);
    }else{
      buildCombinations(mainCategory, subLevels);
    }
  });
}

//recursion every time prefix gets larger first fashion then fashion.men, ...
function buildCombinations(prefix, levels){
  if (levels.length > 0){
  const currentLevel = levels[0];
  const remainingLevels = levels.slice(1); //go to the next section

  currentLevel.forEach(option => {
    buildCombinations(prefix+'.'+ option, remainingLevels) //write the paths
  });
  }else{
    combinations.push(prefix);
    return;
  }
}

collectAllCombinations();
console.log(combinations);

function initializeWeights(){
  combinations.forEach(combo =>{
    weights[combo] = 100;  //every Combination has first a weight of 100
    totalWeight += 100; //counts the sum of all weights
  });
}

initializeWeights();

console.log(weights);
console.log(totalWeight);

async function getWeightsFromFirebase(){
  const currentUser = auth.currentUser;
  if(currentUser){
   const db = getFirestore();
   const userDocRef = doc(db, "users", currentUser.uid);

   try{
     const userDocSnap = await getDoc(userDocRef);

     //check if the user has already his weights
     if(userDocSnap.exists() && userDocSnap.data().weights){
       console.log('weights loaded');

       const savedWeights = userDocSnap.data().weights;

       for (const combo in savedWeights){
         weights[combo] = savedWeights[combo];
         totalWeight += savedWeights[combo];
       }
     }else{
       await setDoc(userDocRef, {
         weights: weights // save the whole objekt
       }, {merge:true});  // merge makes sure that username/email doesnˋt gets overwritten
       console.log('new weights are saved');
     }
     console.log('Current Weights:', weights);
     console.log('Totalweight:', totalWeight);
   }catch(error){
    console.error('Error in Loading or saving the weights:', error); 
   }
  }else{
    console.log('No user logged in. Algorithm isnˋt being able to be set up');
    initializeWeights();
    return;
  }  
}
getWeightsFromFirebase();

export function updateWeights(combo, status){
  if(status === 'like'){
    weights[combo].weight += 5;
    totalWeight += 5;
  }else if(status === 'dislike' && totalWeight > 0){
    weights[combo].weight -= 1;
    totalWeight -= 1;
  }
  saveWeightsInFirebase(weights);
}
async function saveWeightsInFirebase(currentWeights){
  const currentUser = auth.currentUser;
  if (currentUser){
  const db = getFirestore();
  const userDocRef = doc(db, 'users', currentUser.uid);

  try{
    await setDoc(userDocRef, {
      currentWeights: currentWeights  // save all object with new values
    }, {merge: true}); //that prevents that the username or passwort can be overwritten by the weights
    console.log('New Weights safed');
  }catch(error){
    console.error('Saving the Weights failed', error);
    }
  }else{
  console.log('currentUser not found');
  alert('Please Login');
  }
}
