const { readFile, writeFile } = require('fs');

readFile("./context/first.txt", "utf-8", (err, result) => {
    if(err){
        return console.log(err);
    }
    const first = result;
    readFile("./context/second.txt", "utf-8", (err, result) => {
        if(err){
          return  console.log(err);
        }
        const second = result;
        writeFile(
            "./context/result-async.txt", 
            `Here is the result: ${first}, ${second}, `,
            {flag: "a"},
            (err, result) => {
                if(err){ 
                    return console.log(err);
                }
                console.log(result);
            }
          )

    })
})