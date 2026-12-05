function canAliceWin(n: number): boolean {    
    let remainingStones = n;
    let removeCount = 10;
    let currentTurnAlice = true;
    while (remainingStones >= removeCount) {
        // remove stones each round per the rules
        remainingStones -= removeCount;
        // remove count for next turn
        removeCount --;
        // swap between alice and bob
        currentTurnAlice = !currentTurnAlice;
    }

    // reached return after remainingStones becomes less than the removeCount (can no longer continue game)
    return !currentTurnAlice
};