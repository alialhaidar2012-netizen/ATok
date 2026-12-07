import {createHTML} from '../Frontend/meSection.js';
import {auth} from './firebase.js'; //get definded functions from firebase.js
import { signInWithEmailAndPassword, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js'; // get it from firebase

const meSection = document.getElementById("content-me");

onAuthStateChanged(auth, (user) => {        //only if something changes
  if(user){
    console.log("User is already logged in:", user.username);
    window.loggedIn = true;
    createHTML();
  }else{
    console.log("No user logged in");
    user.loggedIn = false;
    prepareForLogin();
  }
});

function prepareForLogin() {
  const loginForm = document.createElement('div');
  loginForm.className = 'login-form'; //class for login that we can later style
  
  const emailInput = document.createElement('input');
  emailInput.type = 'email';
  emailInput.placeholder = 'E-Mail';
  emailInput.id = 'email';

  const usernameInput = document.createElement('input');
  usernameInput.id = 'username-input';
  usernameInput.placeholder = 'username';
  
  const passwordInput = document.createElement('input');    
  passwordInput.type = 'password';
  passwordInput.placeholder = 'Password';
  passwordInput.id = 'password';
  
  const loginButton = document.createElement('button');   
  loginButton.id = 'login-button';
  loginButton.textContent="Login";
  
  const goToRegisterButton = document.createElement('button');
  goToRegisterButton.id = 'register-button';
  goToRegisterButton.className = 'register-link';
  goToRegisterButton.textContent = "No Account? Register and make one";
  
  loginForm.append(emailInput, usernameInput, passwordInput, loginButton, goToRegisterButton);
  
  meSection.innerHTML = "";
  meSection.append(loginForm)
  
  loginButton.addEventListener('click', () => {
  login(emailInput.value, passwordInput.value);
});
  goToRegisterButton.addEventListener('click', () => {
  window.prepareForRegister();  
});
}

async function login(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email,password);
    console.log("Login succeeded", userCredential.user); //Later we will make it more beautifully
        
    window.loggedIn = true;
    createHTML(); // rebuilts the meSection for logged in users where you can post videos
  }catch(error){
    console.log("Check username and password ", error);
  }
}

//do it at the and to avoid an hoisting error
window.prepareForLogin = prepareForLogin; //make it globally accessible
