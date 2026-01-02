// home work

// 1 masala 

// function longestpolindromissubstring(str) {
//     let arr = []
//     let result = []
//     for (let i = 0; i < str.length; i++) {
//         let ong = i
//         let chap = i
//         while (chap >= 0 && ong < str.length && str[chap] === str[ong]) {
//             arr.push(str.slice(chap, ong + 1))
//             chap--
//             ong++
//         }
//         for (let i = 0; i < arr.length; i++) {
//             let enguzun = arr[0]
//             if (arr[i].length > enguzun.length) {
//                 result = arr[i]
//             }
//         }
//     }

//     return result
// }
// console.log(longestpolindromissubstring("badad"));

// 2 masala 

// function rotatearray(arr, k) {
//     for (let i = 0; i < arr.length; i++) {

//     }
// }
// console.log(rotatearray([1,2,3,4,5], 2));

// 3 masala 

// function twosum(arr, target) {
//     for (let i = 0; i < arr.length; i++) {
//         for (let j = 0; j < arr.length; j++) {
//           if (arr[i] + arr[j] === target) {
//        return [i, j]
//         }    
//       }
//     }
// }
// console.log(twosum([2,11,15,7], 9));

// 4 masala 

// function sum(arr, target) {
//    let a = arr.reduce((a, b) => a+b,0)
//    if (a===target) {
//        return true
//    } else {
//        return false
//    }
// }
// console.log(sum([2,7,3], 12));

// 5 masala 

// function makearrsunique(arr) {
//     let result = []
//     let a = arr.flat()
//     for (let i = 0; i < a.length; i++) {
//         let b = a[i]
//         let count = 0
//         for (let j = 0; j < a.length; j++) {
//             if (a[j] === b) {
//                 count++
//             }
//         }
//         if (count === 1) {
//             result.push(b)
//         }
//     }
//     return result
// }
// console.log(makearrsunique([[2, 4, 1], [2, 3, 8]]));

// 6 masala 

// function unique(arr) {
//     let result = []
//     for (let i = 0; i < arr.length; i++) {
//        let a = arr[i]
//        let count = 0
//        for (let j = 0; j < arr.length; j++) {
//           if (arr[j]===a) {
//               count++
//           }
//        }
//        if (count > 2) {
//            result.push(a)
//        }
//     }
//     return [...new Set(result)]
// }
// console.log(unique([1,3,2,1,3,2,1]));

// 7 masala 

// function findPalindromes(a, b) {
//     let result = []
//     for (let i = a; i <= b; i++) {
//        let str = String(i)
//        let reversed = str.split("").reverse().join("")
//        if (str === reversed) {
//            result.push(i)
//        } 
//     }
//     return result
// }
// console.log(findPalindromes(100, 150));

// 8 masala 

//fibonacci sonlar: 0, 1, 1, 2, 3, 5, 8, 13, 21, ...

// function closestFibonacci(n) {
//     let a = 0
//     let b = 1 
//     while (b < n) {
//         let temp = a + b
//         a = b 
//         b = temp 
//     }
//     return [a, b]
// }
// console.log(closestFibonacci(10));

// 9 masala 

// function minmaxdifferense(arr) {
    
//         let min = arr[0];
//         let max = arr[0];
      
//         for (let i = 1; i < arr.length; i++) {
//           if (arr[i] < min) min = arr[i];
//           if (arr[i] > max) max = arr[i];
//         }
      
//         return max - min;
      
// }
// console.log(minmaxdifferense([3,1,4,1,5,9]));

// 10 masala 

// function spiralOrder(matrix) {
//     let result = [];
  
//     let top = 0;
//     let bottom = matrix.length - 1;
//     let left = 0;
//     let right = matrix[0].length - 1;
  
//     while (top <= bottom && left <= right) {
//       for (let i = left; i <= right; i++) {
//         result.push(matrix[top][i]);
//       }
//       top++;
//       for (let i = top; i <= bottom; i++) {
//         result.push(matrix[i][right]);
//       }
//       right--;
//       if (top <= bottom) {
//         for (let i = right; i >= left; i--) {
//           result.push(matrix[bottom][i]);
//         }
//         bottom--;
//       }
//       if (left <= right) {
//         for (let i = bottom; i >= top; i--) {
//           result.push(matrix[i][left]);
//         }
//         left++;
//       }
//     }
//     return result;
//   }
//   console.log(spiralOrder([[1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
//   ]))
  
