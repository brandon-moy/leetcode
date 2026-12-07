function firstMatchingIndex(s: string): number {
    // index of the last char in the string
    const reverseIndex = s.length - 1;

    // loop through the first half since we are checking against the back half
    for (let i = 0; i < Math.ceil(s.length / 2); i++) {
        // if the item at the index matches on the other side return the index
        if (s[i] === s[reverseIndex - i]) return i;
    }
    // return -1 if match is not found in the string
    return -1;
};