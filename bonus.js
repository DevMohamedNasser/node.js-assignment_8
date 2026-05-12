/**
 * @param {string} s
 * @return {number}
 */ 
var romanToInt = function(s) {
    const vals = {
        I: 1,
        V: 5,
        X: 10,
        L: 50,
        C: 100,
        D: 500,
        M: 1000
    };
    let output = Number(0);
    for (let i = 0; i < s.length - 1; i++) {
        let first = vals[s[i]];
        let second = vals[s[i + 1]];
        if (first == second) {
            output += Number(first);
        }
        else if (first > second) {
            // addition
            output += Number(first);
        } else {
            // subtraction
            output -=  first
        }
    }
    output += Number(vals[ s[s.length - 1] ]);

    return output;
};