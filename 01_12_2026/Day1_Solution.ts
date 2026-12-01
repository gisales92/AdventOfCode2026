// Part 1: Identify the three most common IDs in the list and multiply them together
// identify the three most common IDs in the list
import { ids } from './Day1_Input.ts';

const idArray = ids.split('\n').map(Number);

const idFrequency: Record<number, number> = {};
const countFrequency: Record<number, number> = {};
const topThreeIds: number[] = [];

for (const id of idArray) {
    let count = (idFrequency[id] || 0) + 1;
    idFrequency[id] = count;
    countFrequency[count] = (countFrequency[count] || 0) + 1;
    if (count > 1) {
        countFrequency[count - 1]--;
    }
    if (topThreeIds.length < 3) {
        topThreeIds.push(id);
    } else if (topThreeIds.includes(id)) {
        topThreeIds.sort((a, b) => idFrequency[b] - idFrequency[a]);
        continue;
    } else if (count > idFrequency[topThreeIds[2]]) {
        topThreeIds.push(id);
        topThreeIds.sort((a, b) => idFrequency[b] - idFrequency[a]);
        topThreeIds.pop();
    }
}

console.log('Top three most common IDs:', topThreeIds);

const multipliedIds = topThreeIds.reduce((acc, el) => acc * el, 1);
console.log('Product of the top three IDs:', multipliedIds);

// Part 2: Identify the three least common IDs in the list and multiply them together
const bottomThreeIds: Set<number> = new Set();

console.log('countFrequency:', countFrequency);

for (const id of idArray) {
    if (idFrequency[id] <= 2) {
        bottomThreeIds.add(id);
    }
}

console.log('Bottom three least common IDs:', Array.from(bottomThreeIds));

const multipliedBottomIds = Array.from(bottomThreeIds).reduce((acc, el) => acc * el, 1);
console.log('Product of the bottom three IDs:', multipliedBottomIds);
