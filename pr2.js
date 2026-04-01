let str = 'aa aba abba abbba abca abea';

let res = str.match(/ab*a/g);

console.log(res); 
// ['aa', 'aba', 'abba', 'abbba']