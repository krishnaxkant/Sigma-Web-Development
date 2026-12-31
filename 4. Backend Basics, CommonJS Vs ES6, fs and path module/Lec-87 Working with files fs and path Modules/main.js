const fs = require("fs")

console.log(fs)

// {
//   appendFile: [Function: appendFile],
//   appendFileSync: [Function: appendFileSync],
//   access: [Function: access],
//   accessSync: [Function: accessSync],
//   chown: [Function: chown],
//   chownSync: [Function: chownSync],
//   chmod: [Function: chmod],
//   chmodSync: [Function: chmodSync],
//   close: [Function: close],
//   closeSync: [Function: closeSync],
//   copyFile: [Function: copyFile],
//   copyFileSync: [Function: copyFileSync],
//   cp: [Function: cp],
//   cpSync: [Function: cpSync],
//   createReadStream: [Function: createReadStream],
//   createWriteStream: [Function: createWriteStream],
//   exists: [Function: exists],
//   existsSync: [Function: existsSync],
//   fchown: [Function: fchown],
//   fchownSync: [Function: fchownSync],
//   fchmod: [Function: fchmod],
//   fchmodSync: [Function: fchmodSync],
//   fdatasync: [Function: fdatasync],
//   fdatasyncSync: [Function: fdatasyncSync],
//   fstat: [Function: fstat],
//   fstatSync: [Function: fstatSync],
//   fsync: [Function: fsync],
//   fsyncSync: [Function: fsyncSync],
//   ftruncate: [Function: ftruncate],
//   ftruncateSync: [Function: ftruncateSync],
//   futimes: [Function: futimes],
//   futimesSync: [Function: futimesSync],
//   glob: [Function: glob],
//   globSync: [Function: globSync],
//   lchown: [Function: lchown],
//   lchownSync: [Function: lchownSync],
//   lchmod: undefined,
//   lchmodSync: undefined,
//   link: [Function: link],
//   linkSync: [Function: linkSync],
//   lstat: [Function: lstat],
//   lstatSync: [Function: lstatSync],
//   lutimes: [Function: lutimes],
//   lutimesSync: [Function: lutimesSync],
//   mkdir: [Function: mkdir],
//   mkdirSync: [Function: mkdirSync],
//   mkdtemp: [Function: mkdtemp],
//   mkdtempSync: [Function: mkdtempSync],
//   mkdtempDisposableSync: [Function: mkdtempDisposableSync],
//   open: [Function: open],
//   openSync: [Function: openSync],
//   openAsBlob: [Function: openAsBlob],
//   readdir: [Function: readdir],
//   readdirSync: [Function: readdirSync],
//   read: [Function: read],
//   readSync: [Function: readSync],
//   readv: [Function: readv],
//   readvSync: [Function: readvSync],
//   readFile: [Function: readFile],
//   readFileSync: [Function: readFileSync],
//   readlink: [Function: readlink],
//   readlinkSync: [Function: readlinkSync],
//   realpath: [Function: realpath] { native: [Function (anonymous)] },
//   realpathSync: [Function: realpathSync] { native: [Function (anonymous)] },
//   rename: [Function: rename],
//   renameSync: [Function: renameSync],
//   rm: [Function: rm],
//   rmSync: [Function: rmSync],
//   rmdir: [Function: rmdir],
//   rmdirSync: [Function: rmdirSync],
//   stat: [Function: stat],
//   statfs: [Function: statfs],
//   statSync: [Function: statSync],
//   statfsSync: [Function: statfsSync],
//   symlink: [Function: symlink],
//   symlinkSync: [Function: symlinkSync],
//   truncate: [Function: truncate],
//   truncateSync: [Function: truncateSync],
//   unwatchFile: [Function: unwatchFile],
//   unlink: [Function: unlink],
//   unlinkSync: [Function: unlinkSync],
//   utimes: [Function: utimes],
//   utimesSync: [Function: utimesSync],
//   watch: [Function: watch],
//   watchFile: [Function: watchFile],
//   writeFile: [Function: writeFile],
//   writeFileSync: [Function: writeFileSync],
//   write: [Function: write],
//   writeSync: [Function: writeSync],
//   writev: [Function: writev],
//   writevSync: [Function: writevSync],
//   Dirent: [class Dirent],
//   Stats: [Function: deprecated],
//   ReadStream: [Getter/Setter],
//   WriteStream: [Getter/Setter],
//   FileReadStream: [Getter/Setter],
//   FileWriteStream: [Getter/Setter],
//   Utf8Stream: [Getter],
//   _toUnixTimestamp: [Function: toUnixTimestamp],
//   Dir: [class Dir],
//   opendir: [Function: opendir],
//   opendirSync: [Function: opendirSync],
//   constants: [Object: null prototype] {
//     UV_FS_SYMLINK_DIR: 1,
//     UV_FS_SYMLINK_JUNCTION: 2,
//     O_RDONLY: 0,
//     O_WRONLY: 1,
//     O_RDWR: 2,
//     UV_DIRENT_UNKNOWN: 0,
//     UV_DIRENT_FILE: 1,
//     UV_DIRENT_DIR: 2,
//     UV_DIRENT_LINK: 3,
//     UV_DIRENT_FIFO: 4,
//     UV_DIRENT_SOCKET: 5,
//     UV_DIRENT_CHAR: 6,
//     UV_DIRENT_BLOCK: 7,
//     S_IFMT: 61440,
//     S_IFREG: 32768,
//     S_IFDIR: 16384,
//     S_IFCHR: 8192,
//     S_IFIFO: 4096,
//     S_IFLNK: 40960,
//     O_CREAT: 256,
//     O_EXCL: 1024,
//     UV_FS_O_FILEMAP: 536870912,
//     UV_FS_O_TEMPORARY: 64,
//     UV_FS_O_SHORT_LIVED: 4096,
//     UV_FS_O_SEQUENTIAL: 32,
//     UV_FS_O_RANDOM: 16,
//     O_TRUNC: 512,
//     O_APPEND: 8,
//     S_IRUSR: 256,
//     S_IWUSR: 128,
//     F_OK: 0,
//     R_OK: 4,
//     W_OK: 2,
//     X_OK: 1,
//     UV_FS_COPYFILE_EXCL: 1,
//     COPYFILE_EXCL: 1,
//     UV_FS_COPYFILE_FICLONE: 2,
//     COPYFILE_FICLONE: 2,
//     UV_FS_COPYFILE_FICLONE_FORCE: 4,
//     COPYFILE_FICLONE_FORCE: 4
//   },
//   promises: [Getter]
// }

//----------------------------------------------------------------------------------------------------------------------------


console.log("starting")
fs.writeFileSync("krishna.txt", "Krishna is a good boy")
console.log("ending")

//output:

// starting
// fir uske neeche diya gya task complete hoga, fir uske baad next line ka code implement hoga  (due to use of writeFileSync)
// ending
//(But this is not a good approach, JS ka nature asynchronous hota h...)



//-----------------------------------------------------------------------------------------------------------------------------

// Better Approach
console.log("starting")
fs.writeFile("krishnakant.txt", "Krishna is a good boy", () => {
    console.log("Done")
})
console.log("Ending")

//output:

//Starting
//Ending
//Done



//-----------------------------------------------------------------------------------------------------------------------------

fs.writeFile("krishnakant.txt", "Krishna Kant is a good boy", () => {
    fs.readFile("krishnakant.txt", (error, data) => {
        console.log(error, data)
    })
})

// output:
//null <Buffer 4b 72 69 73 68 6e 61 20 4b 61 6e 74 20 69 73 20 61 20 67 6f 6f 64 20 62 6f 79>



//----------------------------------------------------------------------------------------------------------------------------

fs.writeFile("krishnakant.txt", "Krishna Kant is a good boy", () => {
    fs.readFile("krishnakant.txt", (error, data) => {
        console.log(error, data.toString())
    })
})

// output:
//null Krishna Kant is a good boy



//---------------------------------------------------------------------------------------------------------------------------

//CALLBACK HELL.....

fs.writeFile("krishnakant.txt", "Krishna Kant is a good boy", () => {
    fs.readFile("krishnakant.txt", (error, data) => {
        console.log(error, data.toString())
        // again
        fs.writeFile("krishnakant.txt", "Krishna Kant is a good boy", () => {
            fs.readFile("krishnakant.txt", (error, data) => {
                console.log(error, data.toString())
                // again
                fs.writeFile("krishnakant.txt", "Krishna Kant is a good boy", () => {
                    fs.readFile("krishnakant.txt", (error, data) => {
                        console.log(error, data.toString())
                        // again
                        fs.writeFile("krishnakant.txt", "Krishna Kant is a good boy", () => {
                            fs.readFile("krishnakant.txt", (error, data) => {
                                console.log(error, data.toString())
                                // again
                                fs.writeFile("krishnakant.txt", "Krishna Kant is a good boy", () => {
                                    fs.readFile("krishnakant.txt", (error, data) => {
                                        console.log(error, data.toString())
                                        // again
                                        fs.writeFile("krishnakant.txt", "Krishna Kant is a good boy", () => {
                                            fs.readFile("krishnakant.txt", (error, data) => {
                                                console.log(error, data.toString())
                                                // again
                                                fs.writeFile("krishnakant.txt", "Krishna Kant is a good boy", () => {
                                                    fs.readFile("krishnakant.txt", (error, data) => {
                                                        console.log(error, data.toString())
                                                        // again
                                                    })
                                                })
                                            })
                                        })
                                    })
                                })
                            })
                        })
                    })
                })
            })
        })
    })
})

// callback hell se bachne ke liye, 'fs' ne ek naya module diya h, jo promises ka use karta h


//------------------------------------------------------------------------------------------------------------------------


fs.appendFile("krishna.txt", "\nKrishnaRobo", (e, d)=>{
    console.log(d)
})
console.log("ending")

//output:
// krishna.txt mai next line mai KrishnaRobo append ho jaayega

//-----------------------------------------------------------------------------------------------------------------------