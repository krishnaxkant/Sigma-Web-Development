// settle means resolve or reject
// resolve means promise has settled successfully
// reject means promise has not setteled successfully

async function getData(){
    return new Promise ((resolve, reject) => {
        setTimeout(()=>{
            resolve(455)
        }, 3500)
    })
}

async function main(){
    console.log("Loading Modules...")
    console.log("Doing Something else...")
    console.log("Loading data..")

    let data = await getData()          // use of await: jabtak getData se information/Data nahi aajata, jabtak neeche waala code execute nahi hoga; await nahi karenge to hamein promise pakda diya jaayega
    console.log(data)

    console.log("Processing Data...")
}

main()