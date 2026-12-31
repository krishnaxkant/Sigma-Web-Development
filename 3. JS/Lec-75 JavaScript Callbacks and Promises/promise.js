//-------------------------------------------------Promises------------------------------------------------------

let prom1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("Yes I am Done")
        resolve("Success")
    }, 3000)
})

prom1.then((a) => {
    console.log(a)
})


{
    let prom1 = new Promise((resolve, reject) => {
        let a = Math.random();
        if (a < 0.5) {
            reject("No random number was not supporting you...")
        } else {
            setTimeout(() => {
                console.log("Yes I am Done")
                resolve("Success")
            }, 3000)
        }

    })

    prom1.then((a) => {
        console.log(a)
    }).catch((err) => {
        console.log(err)
    })
}

{
    let prom1 = new Promise((resolve, reject) => {
        let a = Math.random();
        if (a < 0.5) {
            reject("No random number was not supporting you...")
        } else {
            setTimeout(() => {
                console.log("Yes I am Done")
                resolve("Success1")
            }, 3000)
        }

    })

    let prom2 = new Promise((resolve, reject) => {
        let a = Math.random();
        if (a < 0.5) {
            reject("No random number was not supporting you...")
        } else {
            setTimeout(() => {
                console.log("Yes I am Done")
                resolve("Success2")
            }, 3000)
        }

    })

    let p3 = Promise.all([prom1, prom2])
    p3.then((a) => {
        console.log(a)
    }).catch((err) => {
        console.log(err)
    })

    // agar p1 aur p2 dono resolve resolve hongi tabhi "[ 'Success1', 'Success2' ]" milega....
}

{
    let prom1 = new Promise((resolve, reject) => {
        let a = Math.random();
        if (a < 0.5) {
            reject("No random number was not supporting you...")
        } else {
            setTimeout(() => {
                console.log("Yes I am Done")
                resolve("Success1")
            }, 3000)
        }

    })

    let prom2 = new Promise((resolve, reject) => {
        let a = Math.random();
        if (a < 0.5) {
            reject("No random number was not supporting you...")
        } else {
            setTimeout(() => {
                console.log("Yes I am Done")
                resolve("Success2")
            }, 3000)
        }

    })

    let p3 = Promise.allSettled([prom1, prom2])
    p3.then((a) => {
        console.log(a)
    }).catch((err) => {
        console.log(err)
    })

    // if both p1 and p2 are resolved :

    // Yes I am Done
    // Yes I am Done
    // [
    //   { status: 'fulfilled', value: 'Success1' },
    //   { status: 'fulfilled', value: 'Success2' }
    // ]


    // if p1 is resolved and p2 is rejected:

    // Yes I am Done
    // [
    // { status: 'fulfilled', value: 'Success1' },
    // {
        // status: 'rejected',
        // reason: 'No random number was not supporting you...'
    // }
    // ]


    // if p1 is rejected and p2 is resolved:

    // Yes I am Done
    // [
    // {
        // status: 'rejected',
        // reason: 'No random number was not supporting you...'
    // },
    // { status: 'fulfilled', value: 'Success2' }
    // ]


    // if both p1 and p2 are rejected:

    // [
    // {
    //     status: 'rejected',
    //     reason: 'No random number was not supporting you...'
    // },
    // {
    //     status: 'rejected',
    //     reason: 'No random number was not supporting you...'
    // }
    // ]
}