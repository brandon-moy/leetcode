function isPrefixString(s: string, words: string[]): boolean {
    let prefix = "";

    for (const word of words) {
        prefix += word;

        if (prefix === s) {
            return true;
        }

        if (prefix.length > s.length) {
            return false;
        }
    }

    return false;
};