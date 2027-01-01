/**
Given two strings s and t, return true if t is an anagram of s, and false otherwise.

 

Example 1:

Input: s = "anagram", t = "nagaram"

Output: true

Example 2:

Input: s = "rat", t = "car"

Output: false

 

Constraints:

1 <= s.length, t.length <= 5 * 104
s and t consist of lowercase English letters.
 

Follow up: What if the inputs contain Unicode characters? How would you adapt your solution to such a case?
 */

export const isAnagram = (s: string, t: string): boolean => {
    if (s.length !== t.length) {
        return false;
    }

    const sHash = new Map<string, number>();
    const tHash = new Map<string, number>();

    for (let i = 0; i < s.length; i++) {
        const sChar = s[i];
        const tChar = t[i];
        if (sChar === undefined || tChar === undefined) continue;

        const sCount = sHash.get(sChar);
        sHash.set(sChar, sCount !== undefined ? sCount + 1 : 0);

        const tCount = tHash.get(tChar);
        tHash.set(tChar, tCount !== undefined ? tCount + 1 : 0);
    }

    for (const [letter, count] of sHash) {
        if (count !== tHash.get(letter)) {
            return false;
        }
    }

    return true;
};