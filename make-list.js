// Version Node.js de make-list.py
const fs=require("fs"),path=require("path"),d=path.join(__dirname,"images");
const files=fs.readdirSync(d).filter(f=>/^\d+\.(png|webp|jpe?g|gif)$/i.test(f)).sort((a,b)=>parseInt(a)-parseInt(b));
fs.writeFileSync(path.join(d,"list.json"),JSON.stringify({files}));
console.log(files.length+" images listées dans images/list.json");
