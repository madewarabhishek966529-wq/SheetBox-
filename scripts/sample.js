const reps=['Aarav Shah','Priya Nair','Rohan Deshmukh','Sneha Kulkarni','Kabir Singh','Meera Iyer'],R=['North','South','East','West'],C=['Electronics','Furniture','Office Supplies','Software'],S=['Completed','Completed','Completed','Shipped','Shipped','Pending','Cancelled'];
let x=7;const r=n=>(x=(x*48271)%2147483647)%n;
const out=['Order ID,Date,Sales Rep,Region,Category,Units,Revenue,Profit,Status'];
for(let i=0;i<100;i++){const u=1+r(20),rev=u*(800+r(4200));out.push([`ORD-${1001+i}`,new Date(Date.UTC(2026,0,3+i*3)).toISOString().slice(0,10),reps[r(6)],R[r(4)],C[r(4)],u,rev,Math.round(rev*(12+r(24))/100),S[r(7)]].join())}
require('fs').writeFileSync('public/samples/sales_2026.csv',out.join('\n')+'\n');
