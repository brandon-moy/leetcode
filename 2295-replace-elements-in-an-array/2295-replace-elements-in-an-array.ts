function arrayChange(nums: number[], operations: number[][]): number[] {
    const map = new Map<number, number>();

    for (let i = 0; i < nums.length; i++) {
        map.set(nums[i], i);
    }

    for (let i = 0; i < operations.length; i++) {
        const [prevNum, newNum] = operations[i];
        const index = map.get(prevNum);

        // has to equal undefined, falsy catches 0
        if (index === undefined) continue;

        nums[index] = newNum;
        map.delete(prevNum);
        map.set(newNum, index);
    }

    return nums;
};