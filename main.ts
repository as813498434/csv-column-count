import F from"fs"
let p="/input/",[n]=F.readdirSync(p)
let s=`${F.readFileSync(p+n)}`
let lines=s.split("\n")
if(lines[lines.length-1]==="")lines.pop()
let out=lines.map(line=>{let q=false,c=1;for(let i=0;i<line.length;i++){let ch=line[i];if(ch=='"'){if(q&&line[i+1]=='"')i++;else q=!q}else if(ch==","&&!q)c++}return c})
F.writeFileSync("/output/"+n.replace(/\.in$/,".out"),out.join("\n")+"\n")
