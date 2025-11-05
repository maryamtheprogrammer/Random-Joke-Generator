const jokeContainer = document.getElementById('joke');
const btn = document.getElementById('btn');
let url = "https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=single";

let getJoke = async () =>{
   
    let data = await fetch(url);
    let item = await data.json();
    jokeContainer.textContent = item.joke;
}

btn.addEventListener("click", getJoke);
getJoke();