// const http = require('http');

// const server1 = http.createServer((req, res) => {
    
//   res.writeHead(200, { 'Content-Type': 'text/plain' });
  
//   res.end("Hello NodeJs");
    
// }
// );

// //json format

// //  const server2=http.createServer((req, res) => {
// //     const data ={name:'Vaishu'}
// //   res.writeHead(200, { 'Content-Type': 'application/json' });
  
// //   res.end(JSON.stringify(data));
// // })


// //html format
// // const server3=http.createServer((req, res) => {
// //   res.writeHead(200, { 'Content-Type': 'text/html' });
  
// //   res.end("<h1>Hello NodeJs</h1>");
// // })


// server1.listen(4000, () => {
//   console.log("server1 running at  http://localhost:4000");
// });

// // server2.listen(4001, () => {
// //   console.log("server2 running at  http://localhost:4001");
// // });

// // server3.listen(4002, () => {
// //   console.log("server3 running at  http://localhost:4002");
// // });


//Url
const {URL}=require('url');
const myurl=new URL("https://www.myntra.com/accessories?f=Brand%3ACaprese%3A%3ACategories%3AClutches%2CHandbags%2CWallets%3A%3AGender%3Amen%20women%2Cwomen&rf=Discount%20Range%3A60.0_100.0_60.0%20TO%20100.0&p=1")
console.log(myurl.protocol)
console.log(myurl.host)
console.log(myurl.pathname)
console.log(myurl.searchParams.get('th'))

//Buffer - works with binary data
const buf1=Buffer.from("Hello NodeJs");
const data = buf1.toString();
const data1=buf1.toJSON();
console.log(buf1)
console.log(data)
console.log(data1)
console.log(buf1[0]); 