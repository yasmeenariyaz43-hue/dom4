// JavaScript code with bugs

// BUG 1: The ID was misspelled as 'massage'. It should be 'message'.
const para = document.querySelector('#message'); 

// BUG 2: 'getElementByName' is not a standard method for ID/class selection; 
// it should be 'getElementById' or 'querySelector'.
const textButton = document.getElementById('textButton'); 

// BUG 3: The standard method name is 'addEventListener', not 'addClickEventListener'.
textButton.addEventListener('click', () => { 
  // BUG 4: The correct property to change text content is 'textContent' or 'innerText'.
  para.textContent = 'New Message'; 
});

const box = document.getElementById('box');
const colorButton = document.getElementById('colorButton');
colorButton.addEventListener('click', () => {
  // BUG 5: There was a typo in 'style', missing the 'e'.
  box.style.backgroundColor = 'blue'; 
});
