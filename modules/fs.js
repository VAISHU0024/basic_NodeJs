const fs=require('fs')

const fileName='demo.txt';
// fs.writeFile(fileName,'Hello,it causes error!',(err)=>{
//     if(err) throw err;
//     console.log('Succesfully Completed')
// });

fs.writeFileSync('demo1.txt','Hello this creating file using filesync')
console.log('file written')

//Read file
//1.readFile() 2.readFilesync()
// function readFile(){
//     fs.readFile(fileName,'utf-8',(err,data) => {
//         if(err) throw err;
//         console.log(data)
//     })
// }

//read file
const data=fs.readFileSync('demo1.txt','utf-8');
console.log(data);
// readFile();


//Append new content
// fs.appendFile(fileName,'Welcome Vaishu!!',(err)=>{
//     if(err) throw err;
//     console.log("appended successfully")
// })

fs.appendFileSync('demo1.txt',"Welcome")
console.log('append success')


//Delete file
// fs.unlink('demo1.txt',(err)=>{
//     if(err) throw err;
//     console.log('file deleted')
// })

fs.unlinkSync('demo1.txt')
console.log('file deleted')

