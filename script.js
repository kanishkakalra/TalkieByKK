
// let speech = new SpeechSynthesisUtterance();


// let voices = [];

// let voiceSelect = document.querySelector("select")

// window.speechSynthesis.onvoiceschanged = () =>{
//  voices = window.speechSynthesis.getVoices();
//  speech.voice = voices[0];

//  voices.forEach((voice, i)=>(voiceSelect.options[i]) = new Option(voice.name, i))
// };

// voiceSelect.addEventListener
// ("change", () =>{
//   speech.voice = voices[voiceSelect.value] ;
// })
// const button = document.querySelector("button")

// const textarea = document.querySelector("textarea");
//  console.log(textarea)

// button.addEventListener("click", ()=>{
//   speech.text = textarea.value;
//   window.speechSynthesis.speak(speech);
// })

let speech = new SpeechSynthesisUtterance();
let voices = [];
const voiceSelect = document.querySelector("select");
const button = document.querySelector("button");
const textarea = document.querySelector("textarea");

// Load voices
function loadVoices() {
  voices = window.speechSynthesis.getVoices();
  voiceSelect.innerHTML = ""; // clear previous options
  voices.forEach((voice, i) => {
    voiceSelect.add(new Option(voice.name + " (" + voice.lang + ")", i));
  });
  speech.voice = voices[0]; // default voice
}

window.speechSynthesis.onvoiceschanged = loadVoices;

// Change voice on selection
voiceSelect.addEventListener("change", () => {
  speech.voice = voices[parseInt(voiceSelect.value)];
});

// Speak text
button.addEventListener("click", () => {
  speech.text = textarea.value;
  window.speechSynthesis.speak(speech);
});
