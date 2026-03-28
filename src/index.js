function displayJoke(response) {
  console.log("joke generated");

  let jokeElement = document.querySelector("#joke");
  jokeElement.innerHTML = "";

  new Typewriter(jokeElement, {
    strings: response.data.answer,
    delay: 10,
    autoStart: true,
    cursor: "",
  });
}

function generateJoke(event) {
  event.preventDefault();

  let instructionsInput = document.querySelector("#user-instructions");
  let apiKey = "eeb99atb8c0co74c0e6854d22838404f";
  let context =
    "You are a humourous person who knows Cantonese and likes to tell jokes. You are going to generate a short joke, in English, but only Hong Kong people will understand the context. Separate each line with a <br />. Make sure to follow the user instructions. Sign the joke with 'Your secret joke writer' inside a <strong> element at the end of the joke and NOT at the beginning";
  let prompt = `User instructions: Generate a Cantonese joke about ${instructionsInput.value}`;
  let apiURL = `https://api.shecodes.io/ai/v1/generate?prompt=${prompt}&context=${context}&key=${apiKey}`;

  let jokeElement = document.querySelector("#joke");
  jokeElement.classList.remove("hidden");
  jokeElement.innerHTML = `<div class="generating"> A moment please, generating a joke about ${instructionsInput.value}</div>`;

  console.log("Generating joke");
  console.log(`Prompt: ${prompt}`);
  console.log(`Context: ${context}`);

  axios.get(apiURL).then(displayJoke);

  /*alert("Generating jokes...");
  let jokeElement = document.querySelector("#joke");
  jokeElement.innerHTML =
    "A woman asks her boyfriend:'Do you think I'm getting fat? The man remembers everything his mother taught him…He pauses… thinks carefully… calculates risk… Then says: No, you're just easier to see. The other day, no one seen him again."; */
}

let jokeFormElement = document.querySelector("#joke-generator-form");
jokeFormElement.addEventListener("submit", generateJoke);
