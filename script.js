// alert("clicked");
// window.alert("clicked");

const resultDiv = document.querySelector('#result');

async function getMeaning() {
    console.log("Clicked")

    let word = document.querySelector('#wordInput').value.trim();

    if (!word) {
        resultDiv.innerHTML = `<p class="text-gray-400 text-lg font-medium">Pleace enter a word👆</p>`;
        return;
    }

    try {
        // const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        const responce = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
        const data = await responce.json();
        console.log(data)

        if (data.title === "No Definitions Found") {
            resultDiv.innerHTML = `<p class="text-gray-400 text-lg font-medium">Pleace enter a valid word👆</p>`;
        } else {
            let meaning = data[0].meanings[0].definitions[0].definition;
            let example = data[0].meanings[0].definitions[0].example || "No example available";
            let phonetic = data[0].phonetics[0]?.text || ''
            let audio = data[0].phonetics[0]?.audio || ''

            resultDiv.innerHTML = `
                <h2 class='text-3xl md:text-xl font-semibold text-blue-700 font-bold'>${data[0].word}<span class='text-gray-500'>${phonetic}</span></h2>
                <p class='text-gray-400 text-2xl md:text-lg font-semibold'>${meaning}</p>
                <p class='text-gray-400 text-2xl md:text-lg font-semibold'>${example}</p>
               ${audio ? `<audio controls src="${audio}"></audio>` : ''}
            `
        }
        console.log(data)
    } catch (error) {
        resultDiv.innerHTML = "<p class='text-gray-400 text-lg font-medium'>Something went wrong</p>"
        console.log(error.message);
    }


}