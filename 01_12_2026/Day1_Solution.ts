// Part 1: Identify the three most common IDs in the list and multiply them together
// identify the three most common IDs in the list
import { ids } from './Day1_Input.ts';

const idArray = ids.split('\n').map(Number);

const idFrequency: Record<number, number> = {};
const countFrequency: Record<number, Set<number>> = {};

for (const id of idArray) {
    let count = (idFrequency[id] || 0) + 1;
    idFrequency[id] = count;
    if (!countFrequency[count]) { countFrequency[count] = new Set(); }
    countFrequency[count].add(id);
    if (count > 1) {
        countFrequency[count - 1].delete(id);
    }
}

// Sort the counts in descending order
let sortedCounts = Object.keys(countFrequency).map(Number).sort((a, b) => b - a);

const topThreeIds: number[] = [];

for (let i=0; i < sortedCounts.length && topThreeIds.length < 3; i++) {
    const count = sortedCounts[i];
    const idsWithCount = Array.from(countFrequency[count]);
    topThreeIds.push(...idsWithCount);
}

console.log('Top three most common IDs:', topThreeIds);

const multipliedIds = topThreeIds.reduce((acc, el) => acc * el, 1);
console.log('Product of the top three IDs:', multipliedIds);

// Part 2: Identify the three least common IDs in the list and multiply them together
const bottomThreeIds: Set<number> = new Set();

for (let i=sortedCounts.length - 1; i >= 0 && bottomThreeIds.size < 3; i--) {
    const count = sortedCounts[i];
    const idsWithCount = Array.from(countFrequency[count]);
    idsWithCount.forEach(id => bottomThreeIds.add(id));
}

console.log('Bottom three least common IDs:', Array.from(bottomThreeIds));

const multipliedBottomIds = Array.from(bottomThreeIds).reduce((acc, el) => acc * el, 1);
console.log('Product of the bottom three IDs:', multipliedBottomIds);
