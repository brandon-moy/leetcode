function replaceDigits(s: string): string {
    const letters: string[] = s.split('');

    for (let i = 1; i < letters.length; i+= 2) {
        const prevCharCode = letters[i - 1].charCodeAt(0)
        const shift = Number(letters[i]);

        const newChar = String.fromCharCode(prevCharCode + shift);

        letters[i] = newChar;
    }

    return letters.join('');
};