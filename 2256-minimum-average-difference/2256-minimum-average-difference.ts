function minimumAverageDifference(nums: number[]): number {
    // sum up all of the numbers in the array so that we do not have to loop the array in each for loop iteraction
    const totalSum = nums.reduce((sum, num) => sum + num, 0);

    let prefixSum = 0;
    let minDiff;
    let minAvgIndex = 0;
    
    for (let i = 0; i < nums.length; i++) {
        prefixSum += nums[i];
        const suffixSum = totalSum - prefixSum;

        // count of items used in the sums to get the averages
        const left = i + 1;
        const right = nums.length - left;

        // Math.floor used due to requirement of averaged rounded DOWN
        const leftAvg = Math.floor(prefixSum / left);
        // needs to check for 0 here since cannot divide by 0
        const rightAvg = right === 0 ? 0 : Math.floor(suffixSum / right);

        const avgDiff = Math.abs(leftAvg - rightAvg);

        // if the avgDiff is smaller or on first iteration we replace our returned minAvgIndex
        if (avgDiff < minDiff || i === 0) {
            minDiff = avgDiff;
            minAvgIndex = i;
        }
    }

    return minAvgIndex;
};