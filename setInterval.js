let run = 3

let inter = setInterval (()=> {
    console.log("hello")
    run -= 1
    if (run < 1) {
        clearInterval(inter)
    }
    console.log(run)
}, 2000)