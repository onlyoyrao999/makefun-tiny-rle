f=require("fs")
n=f.readdirSync("/input")[0]
f.writeFileSync("/output/"+n.replace(/in$/,"out"),(""+f.readFileSync("/input/"+n))
.replace(/^\d+\n|(.)\1*/g,(r,k)=>k?r.length+k:""))