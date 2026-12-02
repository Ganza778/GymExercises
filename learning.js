const f = n => (n % 3 ? '' : 'fizz') + (n % 5 ? '' : 'buzz') || n;

console.log(f(8));