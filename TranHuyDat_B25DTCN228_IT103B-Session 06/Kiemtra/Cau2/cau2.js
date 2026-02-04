let price = [100, 200, 300, 400];

for (const element of price) {
  console.log(element);
}

for (const deptrai in price) {
  console.log(deptrai);
}

let sum = 0;
for (let i = 0; i < price.length; i++) {
  if (i % 2 == 0) sum += price[i];
}
console.log(`Tổng của các index chẵn :${sum}`);
