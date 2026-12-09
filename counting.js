function lookSay(number) {
	//TODO
	const str = String(number);
	let resultStr = '';
	let count = 1;

	for (let i = 0; i < str.length; i++) {
		str[i] === str[i + 1] ? count++ : ((resultStr += `${count}${str[i]}`), count = 1);
	}

	return Number(resultStr);
}

console.log(lookSay(76));