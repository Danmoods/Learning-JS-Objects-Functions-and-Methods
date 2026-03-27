//Nested function => function inside another function

function outerfn(){
    let message = "Hello World"

    function innerfn(){
        console.log(message)
    }
    innerfn()
}

outerfn()