function stringCalculator(numbers) {
    if (numbers === "" || numbers === null || numbers === undefined) return 0;

    if (numbers.includes(",\n")) throw new Error("Entrée non valide");

    const cleanNumbers = numbers.replace(/[^0-9\-]/g, ',').split(',').map(Number);

    const negativeNumber = cleanNumbers.filter(number => number < 0);
    
    if (negativeNumber.length > 0) throw new Error("Un ou plusieurs nombres negatif " + negativeNumber);

    let result = 0;
    
    for (const number of cleanNumbers) {
        result += number;
    }

    return result;
    
};

// stringCalculator("1, -3, 5, -7");

module.exports = stringCalculator;