f=require('fs'),n=f.readdirSync(d='/input/')[0]
f.writeFileSync('/output/'+n.slice(0,-2)+'out',(''+f.readFileSync(d+n)).replace(/^\d+\r?\n|(.)\1*/g,(m,c)=>c?m.length+c:''))