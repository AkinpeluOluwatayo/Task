function capitalizeWords(text: string): string {
    let words: string[] = text.split(" ");
    let result: string = "";

    for (let word of words) {
        result += word.charAt(0).toUpperCase() + word.slice(1) + " ";
    }

    return result.trim();
}

console.log(capitalizeWords("this is a tree"));