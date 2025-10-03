// 1
// 2

for (let a = 2; a <= 22; a += 1){
    if (a %2 === 1) {
        continue
    }
    console.log(a);
}

// 3

for (let i = 1; i <= 10; i += 1){
    console.log(`7 x ${i} = ${7 * i}`);
    
}

// 4
const n = Number(prompt("Enter number from 1 to 999"));
for (let number = 0; number < 1000; number += 1){
    if (number >= n) {
        break
    }
    console.log(number);
    
}

// 5