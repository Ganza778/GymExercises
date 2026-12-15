function getLengthOfMissingArray(arrayOfArrays) {
	if (!arrayOfArrays || arrayOfArrays.length === 0) {
		return 0;
	}

	const lengths = arrayOfArrays.map(function (arr) {
		if (arr) {
			return arr.length;
		} else {
			return 0;
		}
	});

	if (lengths.includes(0)) {
		return 0;
	}

	lengths.sort(function (a, b) { return a - b });

	for (var i = lengths[0]; i < lengths[lengths.length - 1]; i++) {
		if (!lengths.includes(i)) {
			return i;
		}
	}
	return 0;
}