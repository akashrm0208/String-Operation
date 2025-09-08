function doOperations() {
    let str = document.getElementById('input').value.trim();
    document.getElementById('length').textContent = str.length;
    document.getElementById('uppercase').textContent = str.toUpperCase();
    document.getElementById('lowercase').textContent = str.toLowerCase();

    let Str = document.getElementById('input').value.trim();
    let words = Str.split(" ");
    let totalWords = 0;
    for (let i = 0; i < words.length; i++) {
        if (words[i] !== "") {
            totalWords++;
        }
    }
    document.getElementById('totalWords').textContent = totalWords;

    if (words.length === 1) {
        let word = words[0];
        let mid = Math.floor(word.length / 2);
        let middle = (word.length % 2 === 0) ? word[mid - 1] + word[mid] : word[mid];
        document.getElementById('middle').textContent = middle;
    } else {
        document.getElementById('middle').textContent = "NA";
    }

    let jai = document.getElementById('input').value.trim();
    let vowels = 'aeiouAEIOU';
    let count = 0;
    for (let i = 0; i < jai.length; i++) {
        let char = str[i];
        if (vowels.indexOf(char) !== -1) {
            count++;
        }
    }
    document.getElementById('vowelsCount').textContent = count;

    let cons = document.getElementById('input').value.trim();
    let sum = 0;
    cons = cons.toLowerCase();

    for (let i = 0; i < cons.length; i++) {
        let char = cons[i];
        if ((char >= 'a' && char <= 'z') && char !== 'a' && char !== 'e' && char !== 'i' && char !== 'o' && char !== 'u') {
            sum++;
        }
    }
    document.getElementById('consonantsCount').textContent = sum;

    let camel = words.map((word, index) => {
        if (index === 0) {
            return word.toLowerCase();
        } else {
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        }
    }).join('');
    document.getElementById('camelCase').textContent = camel;
}