function largestInteger(nums: number[], k: number): number {
    const numsLength = nums.length;

    // one subarray of size k
    if (k === numsLength) {
        return Math.max(...nums);
    }

    // if we pass that we count the occurences
    // this count array is the numbers between 0 and 50 which is listed in the constraints
    const count = new Array<number>(51).fill(0);
    for (const num of nums) {
        count[num]++;
    }

    // if every element is a subarray of 1 length
    if (k === 1) {
        for (let val = 50; val >= 0; val--) {
            if (count[val] === 1) {
                return val;
            }
        }
        return -1;
    }

    // if k is greater than 1 but less than nums length
    // we only need to check the first and last elements because subarrays will overlap all but first/last numbers on either side
    let output = -1;

    // check if first number is unique
    if (count[nums[0]] === 1) {
        output = Math.max(output, nums[0]);
    }

    // check if last number is unique
    if (count[nums[numsLength - 1]] === 1) {
        output = Math.max(output, nums[numsLength - 1]);
    }

    return output;
};