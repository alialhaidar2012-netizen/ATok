export function createActionButtons(){
  const template = document.getElementById('action-buttons-template');
  if(!template){
    console.warn('Template for the buttons is missing');
    return null;
  }else{
    return template.content.cloneNode(true);    //the parameter true makes it copy the class, the attribute, the text, etc.
  }
}
