function resultingString(s: string): string {
    // output array
    const outputArr:string[] = [];
    // loop through the string, array is for reference
    for (let i = 0; i < s.length; i++) {
        // current character code of index character
        let currentChar = s.charCodeAt(i);

        // checks that there are values in the array, otherwise we should add the current index
        if (outputArr.length > 0) {
            // character code of previous letter in the output array
            let diffChar = outputArr[outputArr.length - 1].charCodeAt(0);
            let diffVal = Math.abs(currentChar - diffChar);

            // charCode values 1 diff is character before in alphabet, 25 is character after in alphabet (wraps around)
            if (diffVal === 1 || diffVal === 25) {
                // remove the character
                outputArr.pop();
                // continue onto next iteraction without pushing to the output array
                continue;
            }
        }
        outputArr.push(s[i]);
    }

    // return the joined array as a string
    return outputArr.join('');
};