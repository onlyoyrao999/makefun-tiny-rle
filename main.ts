import*as f from"fs"
for(let n of f.readdirSync("/input"))if(n.endsWith(".in")){
let a=(f.readFileSync("/input/"+n)+"").split(/\r?\n/),o=[]
for(let s of a.slice(1,+a[0]+1)){let r="",j=0
while(j<s.length){let c=s[j],k=j;while(s[j]==c)j++;r+=j-k+c}o.push(r)}
f.writeFileSync("/output/"+n.slice(0,-2)+"out",o.join("\n"))}
