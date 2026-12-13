/* global showVideoPreview */
import {createHTML} from '../Frontend/meSection.js';
// Storage (upload videos)
import { getStorage, ref, uploadBytes, getDownloadURL } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js';
//Firestore (save URL)
import { getFirestore, collection, addDoc, doc, getDoc } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

import{auth} from './firebase.js';

function openCamera() {
  const videoInput = document.createElement('input')
  videoInput.type ='file';
  videoInput.accept = 'video/*, image/*' //only photos and videos
  videoInput.capture = 'environment'; //open backcamera
  
  videoInput.onchange = (e) => {
    const file = e.target.files[0];
    if (file) showVideoPreview(file);
  };
  videoInput.click();
}
window.openCamera = openCamera;

function openGallery() {
  const videoInput = document.createElement('input')
  videoInput.type = 'file';
  videoInput.accept = 'video/*, image/*' //only photos and videos
  
  videoInput.onchange = (e) => {
    const file = e.target.files[0]; //takes only the first
    if(file) window.showVideoPreview(file);
  };
  videoInput.click();
}
window.openGallery = openGallery;

async function uploadVideo(file, category, subCategories){
  const currentUser = auth.currentUser;

  //stops the function if you arent logged in 
  if(!currentUser){
    alert('Please login first');

    if(window.prepareForLogin){
      window.prepareForLogin();
    }
    return;                     
  } 
  
  const storage = getStorage();
  const db = getFirestore(); // db means database

  try{
    //get username from the firestore
    const userDocRef = doc(db, "users", currentUser.uid);
    const userDocSnap = await getDoc(userDocRef);

    let username = "anonym";
    if(userDocSnap.exists()){
      username = userDocSnap.data().username;
    }

    //upload video in the storage    
    const subPath = subCategories.join('/');
    let path = 'videos/' + category + '/'+(subPath ? subPath + '/':'')+ Date.now() + '_'+ file.name;  
    const storageRef = ref(storage, path);  //upload in the storage

    const allPaths = [category];

    let currentPath = category;
    
    subCategories.forEach(sub => {
      currentPath += '.' + sub;
      allPaths.push(currentPath);
    });
    await uploadBytes(storageRef, file); //get URL
    //get the link
    const downloadURL = await getDownloadURL(storageRef);
    
    const cleanedTitle = file.name.replace(/^(the|a|an)\s+/i, '');  //'^' this means the beginning of a text "/s+" means if there are more Letters behind it doesn't take them e.g. Theater it takes the 'the' the i stands fore case-insensitive
    
    //only the link to save storage space
    await addDoc(collection(db, 'videos'), {
      name : file.name,
      searchTitle: cleanedTitle,               // this is for easier searching
      url: downloadURL,
      createdAt: Date.now(),
      category: category,
      subCategories: subCategories,
      paths: allPaths,
      username: username,
      userId: currentUser.uid //UID for maybe other features
    });
    
    alert('Video posted!');
    createHTML();
    
  }catch(error){
    alert('Something went wrong' + error.message);
  }
}
window.uploadVideo = uploadVideo;
