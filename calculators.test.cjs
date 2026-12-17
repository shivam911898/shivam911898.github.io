const fs=require("fs"),vm=require("vm"),assert=require("assert")
let code=fs.readFileSync("index.html","utf8").split("<script>")[1].split("const $=")[0];vm.runInNewContext(code+`
for(const [i,d] of demos.entries()){let out=d[5](...d[4].map(x=>x[1]));assert.equal(out[1],['₹4,900','₹81,300','₹6,840','₹50,250','₹41,400'][i])}
assert.equal(typeof demos[0][5]('2027-01-01','2026-12-31',20,0),'string')
assert.equal(demos[3][5](1,100,301,300,10,0)[1],'₹110')
assert.equal(demos[4][5](1,1,5,1,5,1)[0],'Equal cost')
assert.equal(demos[0][5]('2027-01-01','2027-01-02',1500,1700)[0],'Refund due')
assert.equal(demos[1][5](1,10,10,0,0,101),'Advance exceeds the estimate.')
assert.equal(demos[2][5](5,1,100,0,0,100)[1],'₹0')
console.log("Five examples and six boundary cases passed.")
`,{assert,console})