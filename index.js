const searchBtn = document.getElementById("search-button"); 
const searchInput = document.getElementById("search-input"); 
const result = document.getElementById("result"); 

let favorites = []; 

searchBtn.addEventListener("click", searchWord); 

searchInput.addEventListener("keypress", function (e) { 
if (e.key === "Enter") { 
searchWord(); 
} 
}); 

async function searchWord() { 
const word = searchInput.value.trim(); 

if (!word) { 
result.innerHTML = "Please enter a word"; 
return; 
} 

try { 
const response = await fetch( 
`https://api.dictionaryapi.dev/api/v2/entries/en/${word}` 
); 

if (!response.ok) { 
throw new Error("Word not found"); 
} 

const data = await response.json(); 
displayWord(data); 
} catch (error) { 
result.innerHTML = error.message; 
} 
} 

function displayWord(data) { 
const wordData = data[0]; 

const word = wordData.word; 
const phonetic = wordData.phonetic || "No pronunciation available"; 

const meaning = wordData.meanings[0]; 
const definition = meaning.definitions[0].definition; 
const example = 
meaning.definitions[0].example || "No example available"; 

result.innerHTML = ` 
<h2>${word}</h2> 
<p><strong>Pronunciation:</strong> ${phonetic}</p> 
<p><strong>Meaning:</strong> ${definition}</p> 
<p><strong>Example:</strong> ${example}</p> 
<button onclick="saveWord('${word}')">Save Word</button> 
`; 
} 

function saveWord(word) { 
if (!favorites.includes(word)) { 
favorites.push(word); 
updateFavorites(); 
} 
} 

function updateFavorites() { 
let list = document.getElementById("favorites"); 

if (!list) return; // prevents crash if not in HTML

list.innerHTML = favorites.map(word => `<li>${word}</li>`).join(""); 
} 