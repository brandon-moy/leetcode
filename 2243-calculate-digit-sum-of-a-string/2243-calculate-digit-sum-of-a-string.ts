function digitSum(s: string, k: number): string {
    // Keep repeating rounds until the string is short enough
    while (s.length > k) {
        // create chunks in the size of the number passed as argument (round 1)
        const chunks: string[] = [];
        for (let i = 0; i < s.length; i += k) {
            chunks.push(s.slice(i, i + k));
        }

        // get the sum of the digits from the chunks to combine (round 2)
        const digitSums: number[] = [];
        for (let i = 0; i < chunks.length; i++) {
            const sum = [...chunks[i]].reduce((total, digit) => total + Number(digit), 0);
            digitSums.push(sum);
        }

        // Update 's' so the next loop iteration processes the new string
        s = digitSums.join('');
    }

    return s;
};