function capitalizeWords(text) {

    let words = text.split(" ");

    let result = "";

    for (let word of words) {
        result += word.charAt(0).toUpperCase() + word.slice(1) + " ";
    }
    return result.trim();

}

console.log(capitalizeWords("this is a tree"));