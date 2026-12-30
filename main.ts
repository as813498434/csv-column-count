import F from"fs"
let p="/input/",[n]=F.readdirSync(p)
let s=F.readFileSync(p+n,"utf8").replace(/\r\n/g,"\n")
let lines=s.split("\n")
if(lines[lines.length-1]==="")lines.pop()
let count=line=>{let q=false,c=1;for(let i=0;i<line.length;i++){let ch=line[i];if(ch=='"'){if(q&&line[i+1]=='"')i++;else q=!q}else if(ch==","&&!q)c++}return c}
let out=lines.map(count)
F.writeFileSync("/output/"+n.replace(/\.in$/,".out"),out.join("\n")+"\n")
