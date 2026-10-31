// Promise concurrency limiter
// export const promisePool = async <T,>(
//   tasks: (() => Promise<T>)[],
//   concurrency: number,
// ) => {
//   if (concurrency <= 0) {
//     throw new Error("Concurrency must be greater than zero");
//   }

//   const results: T[] = new Array(tasks.length);
//   let nextIndex = 0;

//   const worker = async () => {
//     while (true) {
//       const currentIndex = nextIndex++;

//       if (currentIndex >= tasks.length) {
//         return;
//       }

//       results[currentIndex] = await tasks[currentIndex]();
//     }
//   };

//   const workerCount = Math.min(concurrency, tasks.length);

//   const workers = Array.from({ length: workerCount }, () => worker());

//   await Promise.all(workers);

//   return results;
// };

// curry function

// function curry(fn) {
//   return function curried(...args) {
//     if (args.length >= fn.length) {
//       return fn(...args);
//     }
//     return function (...nextargs) {
//       return curried(...args, ...nextargs);
//     };
//   };
// }

// type AnyFunction = (...args: never[]) => unknown;

// export const curry = <T extends AnyFunction>(fn: T) => {
//   const curried = (...args: unknown[]): unknown => {
//     if (args.length >= fn.length) {
//       return fn(...(args as Parameters<T>));
//     }

//     return (...nextArgs: unknown[]) => {
//       return curried(...args, ...nextArgs);
//     };
//   };

//   return curried;
// };
// const multiply = (a: number, b: number) => a * b;
// const curriedMultiply = curry(multiply);
// const result = curriedMultiply(2)(3);

// export const promiseAll = <T,>(promises: (Promise<T> | T)[]): Promise<T[]> => {
//   return new Promise((resolve, reject) => {
//     const results: T[] = [];
//     let completed = 0;

//     if (promises.length === 0) {
//       resolve([]);
//       return;
//     }

//     promises.forEach((promise, index) => {
//       Promise.resolve(promise)
//         .then((result) => {
//           results[index] = result;
//           completed++;

//           if (completed === promises.length) {
//             resolve(results);
//           }
//         })
//         .catch(reject);
//     });
//   });
// };

// export const promiseRace = <T,>(promises: Promise<T>[]) => {
//   return new Promise((resolve, reject) => {
//     promises.forEach((promise) => {
//       Promise.resolve(promise)
//         .then((result) => {
//           resolve(result);
//         })
//         .catch(reject);
//     });
//   });
// };

// function throttle(func, delay) {
//   let lastCall = 0;
//   let timeOutId = null;
//   return function (...args) {
//     let now = Date.now();
//     let remaining = delay - (now - lastCall);
//     if (remaining <= 0) {
//       if (timeOutId) {
//         clearTimeout(timeOutId);
//         timeOutId = null;
//       }
//       lastCall = Date.now();
//       func.apply(this, args);
//     } else if (!timeOutId) {
//       timeOutId = setTimeout(() => {
//         lastCall = Date.now();
//         timeOutId = null;
//         func.apply(this, args);
//       }, remaining);
//     }
//   };
// }

// const throttle = <T extends (...args: any[]) => any>(
//   func: T,
//   delay: number
// ): ((...args: Parameters<T>) => void) => {
//   let lastCall = 0;

//   return (...args: Parameters<T>): void => {
//     const now = Date.now();
//     if (now - lastCall >= delay) {
//       func(...args);
//       lastCall = now;
//     }
//   };
// };

// function debounce(fn, delay) {
//   leet timeout = null;
//    return function(...args){
//     clearTimeout(timeout);
//     timeout = setTimeout(() => {
//         fn.apply(this, args);
//     }, delay);
//    }
// }
