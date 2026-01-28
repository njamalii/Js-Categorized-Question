// Beginner Javascript Questions
// Q1
function sumOfDigit(num) {
    var sum = 0;
    while (num > 0) {
        var x = num % 10;
        sum += x;
        num = Math.trunc(num / 10);
    }
    return sum;
}
console.log(sumOfDigit(234))
// Q2
function evenOrOdd(num) {
    if (num % 2 == 0) {
        return "Even";
    } else {
        return "Odd";
    }
}
console.log(evenOrOdd(33))
// Q3
function findPositive(arr) {
    var result = [];
    for (var i = 0; i < arr.length; i++) {
        if (arr[i] > 0) {
            result.push(arr[i]);
        }
    }
    return result;
}
console.log(findPositive([2, -3, 4, -1]))
// Q4
function countVowels(str) {
    var count = 0;
    var v = "aeoui";
    var str1 = str.toLowerCase();
    for (var i = 0; i < str1.length; i++) {
        if (v.includes(str[i])) {
            count++;
        }
    }
    return `${count} vowels in String`;
}
console.log(countVowels("Hello"))
// Q5
function reverseString(str) {
    var res = "";
    for (var i = str.length - 1; i >= 0; i--) {
        res += str[i];
    }
    return res;
}
console.log(reverseString("hello"));
// Intermidiate Javascript Question
// Q1
function doublingDigitLessThan10(arr) {
    var result = [];
    for (var i = 0; i < arr.length; i++) {
        var element = arr[i];
        var arrnum = element.toString().split("").map(Number);
        var res = arrnum.every(num => num * 2 < 10);
        if (res) {
            result.push(element);
        }
    }
    return result;
}
console.log(doublingDigitLessThan10([123, 567, 248]));
// Q2
function checkPalindrome(num) {
    var original = num;
    var s = 0;
    while (num > 0) {
        var x = num % 10;
        s = s * 10 + x;
        num = Math.trunc(num / 10);
    }
    if (s == original) {
        return "Palindrome";
    } else {
        return "Not Palindrome";
    }
}
console.log(checkPalindrome(121));
// Q3
function oddDigitResult(arr) {
    var result = [];
    for (var i = 0; i < arr.length; i++) {
        var element = arr[i];
        var arrnum = element.toString().split("").map(Number);
        var transformed = [];
        for (var j = 0; j < arrnum.length; j++) {
            if (j % 2 == 0) {
                arrnum[j] = arrnum[j] * 2;
                transformed.push(arrnum[j]);
            } else {
                arrnum[j] = arrnum[j] * 3;
                transformed.push(arrnum[j]);
            }
        }
        var res = transformed.every(num => num % 2 != 0);
        if (res) {
            result.push(element);
        }
    }
    return result;
}
console.log(oddDigitResult([135, 246, 111, 357]));
// Q4
function largestNum(arr) {
    var max = arr[0];
    var second = -Infinity;//represents a number smaller than any other number
    for (var i = 1; i <= arr.length - 1; i++) {
        if (arr[i] > max) {
            second = max;//
            max = arr[i];
        } else if (arr[i] > second && arr[i] != max) {
            second = arr[i];
        }
    }
    return second;
}
console.log(largestNum([5, 3, 9, 7]))
// Q5
function secondSmallestNum(arr) {
    var min = arr[0];
    var second = Infinity;//represents a number bigger than any other number
    for (var i = 1; i <= arr.length - 1; i++) {
        if (arr[i] < min) {
            second = min;
            min = arr[i];
        } else if (arr[i] < second && arr[i] != min) {
            second = arr[i];
        }
    }
    return second;
}
console.log(secondSmallestNum([5, 3, 9, 7]));
// Advanced Javascript Questions
// Q1
function transformedIsPalindrom(arr) {
    var result = [];
    for (var i = 0; i < arr.length; i++) {
        var element = arr[i];
        var arrnum = element.toString().split("").map(Number);
        var transformed = [];
        for (var j = 0; j < arrnum.length; j++) {
            if (j % 2 == 0) {
                arrnum[j] = arrnum[j] * 2;
                transformed.push(arrnum[j]);
            } else {
                arrnum[j] = arrnum[j] * 3;
                transformed.push(arrnum[j]);
            }
        }
        var str = transformed.join("");
        var reversed = str.split("").reverse().join("");
        if (reversed == str) {
            result.push(element);
        }
    }
    return result;
}
console.log(transformedIsPalindrom([121, 132, 242]));
// Q2
function MissingNum(arr) {
    var n = arr.length + 1;
    var rsum = 0;
    var fsum = (n * (n + 1)) / 2;
    for (var i = 0; i < arr.length; i++) {
        rsum += arr[i];
    }
    return fsum - rsum;
}
console.log(MissingNum([1, 2, 4, 5]));
// Q3
function mostFrequent(arr) {
    var freq = {};
    var maxCount = 0;
    var mostFrequent;
    for (var i = 0; i < arr.length; i++) {
        var num = arr[i];
        if (freq[num]) {
            freq[num]++;
        } else {
            freq[num] = 1;
        }
        if (freq[num] > maxCount) {
            maxCount = freq[num];
            mostFrequent = num;
        }
    }
    return mostFrequent;
}
console.log(mostFrequent([1, 3, 2, 3, 4, 3, 2]));
// Q4
function findTwoMissingNum(arr) {
    var n = arr.length + 2;
    var fsum = (n * (n + 1)) / 2;
    var rsum = 0;
    for (var i = 0; i < arr.length; i++) {
        rsum += arr[i];
    }
    var sumMissing = fsum - rsum;
    return sumMissing;
}
console.log(findTwoMissingNum([1, 2, 4, 6]))
// Q5
function reversePalindrom(str) {
    var w = str.split("").reverse().join("");
    if (w == str) {
        return "Palindrom";
    } else {
        return "Not Palindrom";
    }
}
console.log(reversePalindrom("HaH"))


