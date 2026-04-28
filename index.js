//load synonyms
const createsynonyms=(array)=>{
  const elements=array.map(element=>
    `<span class="btn">${element}</span>`
  );
  return elements.join(' ');
}

//speak the word
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

//spinner
const managespinner=(status)=>{
  if(status==true){
    document.getElementById('spinner').classList.remove('hidden');
    document.getElementById('word-container').classList.add('hidden');

  }
  else{
    document.getElementById('word-container').classList.remove('hidden');
    document.getElementById('spinner').classList.add('hidden');

  }
}


const loadlavels = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((json) => displaylavel(json.data));
};

// remove active class
const removeactive = () => {
  const lessonbuttons = document.querySelectorAll(".lesson-btn");
  // console.log(lessonbuttons);
  lessonbuttons.forEach((each) => {
    each.classList.remove("active");
  });
};

//load each words according to lavel no
const loadword = (id) => {
  managespinner(true);
  // console.log(id);
  fetch(`https://openapi.programming-hero.com/api/level/${id}`)
    .then((res) => res.json())
    .then((json) => {
      removeactive();
      // console.log(json);
      const clickbtn = document.getElementById(`lesson-btn-${id}`);
      // console.log(clickbtn);
      clickbtn.classList.add("active");
      displayword(json.data);
    });
};

//load detail to modal
const loadworddetails=(id)=>{
  const url=`https://openapi.programming-hero.com/api/word/${id}`;
  // console.log(url);
  fetch(url).then(res=>res.json()).then(json=>{
    // console.log(json);
    displayworddetails(json.data);
  })
}

//display the word details
const displayworddetails=(details)=>{
  // console.log(details);
  const modalcontainer=document.getElementById('modal_container');
  modalcontainer.innerHTML=`
   <div>
            <h2 class="text-xl font-bold">
              ${details.word} ( <i class="fa-solid fa-microphone-lines"></i> :${details.pronunciation})
            </h2>
          </div>
          <div>
            <h2 class="font-bold mb-3">Meaning</h2>
            <p>${details.meaning}</p>
          </div>
          <div>
            <h2 class="font-bold mb-3">Example</h2>
            <p>${details.sentence}</p>
          </div>
          <div>
            <h2 class="font-bold mb-3">সমার্থক শব্দ গুলো</h2>
            <div class="">
              ${createsynonyms(details.synonyms)}
            </div>
          </div>
  `;
  document.getElementById('my_modal_5').showModal();
}

//display each wordaccording to lavel
const displayword = (words) => {
  // console.log(words);
  const wordcontainer = document.getElementById("word-container");
  wordcontainer.innerHTML = "";

  //if no word found
  if (words.length == 0) {
    wordcontainer.innerHTML = `<div class="text-center col-span-full space-y-6 font-bangla p-10">
      <img class="mx-auto" src="./assets/alert-error.png"/>
        <p class="text-neutral/60 text-[14px]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
      <h2 class="text-2xl font-bold">নেক্সট Lesson এ যান</h2>
     </div>`;
     managespinner(flase);
     return;
  }

  words.forEach((each) => {
    // console.log(each);
    const card = document.createElement("div");
    card.innerHTML = `
        <div class="space-y-4 bg-white rounded-sm py-10 px-5 text-center">
        <h2 class="text-2xl font-semibold">${each.word ? each.word : "No Word detected !!"}</h2>
        <p class="text-lg">Meaning /Pronounciation</p>
        <div class="text-gray-700 text-lg font-semibold">"${each.meaning ? each.meaning : "No meaning found!"} / ${each.pronunciation ? each.pronunciation : "Pronunciation not found!"}"</div>
        <div class="flex justify-between">
          <button onclick="loadworddetails(${each.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-circle-info"></i></button>
          <button onclick="pronounceWord('${each.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume-high"></i></button>  
        </div>
      </div>
        `;
    wordcontainer.appendChild(card);
  });
  managespinner(false);
};

//display all lavels
const displaylavel = (lavels) => {
  const lavelcontainer = document.getElementById("lavelcontainer");
  lavelcontainer.innerHTML = "";

  lavels.forEach((each) => {
    const btndiv = document.createElement("div");
    btndiv.innerHTML = `
        <button id="lesson-btn-${each.level_no}" onclick="loadword(${each.level_no})" class="btn btn-outline btn-primary lesson-btn">
                  <i class="fa-solid fa-book-open"></i>
                  Lesson - ${each.level_no}
                  </button>
        `;
    lavelcontainer.appendChild(btndiv);
  });
};
loadlavels();

//search
document.getElementById("btn-search").addEventListener("click",()=>{
  removeactive();
  const input=document.getElementById("input-search");
  const value=input.value.trim().toLowerCase();
  // console.log(value);

  fetch("https://openapi.programming-hero.com/api/words/all")
  .then(res=>res.json()).then(json=>{
    // console.log(json);
    const allwords=json.data;
    const filter=allwords.filter(each=>each.word.toLowerCase().includes(value));
    displayword(filter);
  });

  })
