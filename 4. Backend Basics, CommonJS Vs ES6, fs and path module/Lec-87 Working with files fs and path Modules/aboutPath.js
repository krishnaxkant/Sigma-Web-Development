import path from "path"

console.log(path)

// output:
// {
//   resolve: [Function: resolve],
//   normalize: [Function: normalize],
//   isAbsolute: [Function: isAbsolute],
//   join: [Function: join],
//   relative: [Function: relative],
//   toNamespacedPath: [Function: toNamespacedPath],
//   dirname: [Function: dirname],
//   basename: [Function: basename],
//   extname: [Function: extname],
//   format: [Function: bound _format],
//   parse: [Function: parse],
//   matchesGlob: [Function: matchesGlob],
//   sep: '\\',
//   delimiter: ';',
//   win32: [Circular *1],
//   posix: <ref *2> {
//     resolve: [Function: resolve],
//     normalize: [Function: normalize],
//     isAbsolute: [Function: isAbsolute],
//     join: [Function: join],
//     relative: [Function: relative],
//     toNamespacedPath: [Function: toNamespacedPath],
//     dirname: [Function: dirname],
//     basename: [Function: basename],
//     extname: [Function: extname],
//     format: [Function: bound _format],
//     parse: [Function: parse],
//     matchesGlob: [Function: matchesGlob],
//     sep: '/',
//     delimiter: ':',
//     win32: [Circular *1],
//     posix: [Circular *2],
//     _makeLong: [Function: toNamespacedPath]
//   },
//   _makeLong: [Function: toNamespacedPath]
// }

let myPath = "~/Desktop/Sigma-Web-Development/Lec-87 Working with files fs and path path Modules/aboutPath.js"
console.log(path.extname(myPath))           // .js  (returns the extension name of the given file)

console.log(path.dirname(myPath))           // ~/Desktop/Sigma-Web-Development/Lec-87 Working with files fs and path path Modules

console.log(path.basename(myPath))          // aboutPath.js

console.log(path.join("c:/", "programs/kannu.txt"))    // c:\programs\kannu.txt

// path.join() kya karta hai?
// path.join() multiple path segments ko combine karke ek valid path banata hai.

// Iska matlab sirf itna hai ki Node.js ne tumhare diye hue paths ko combine karke ek path bana diya.
// path.join() ye check nahi karta ki folder ya file actually exist karti hai ya nahi.