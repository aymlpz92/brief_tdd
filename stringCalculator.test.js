const stringCalculator = require('./stringCalculator')

describe("Tests de la fonction stringCalculator", () => {

    test("retourne 0 en cas de string vide", () => {
        expect(stringCalculator("")).toBe(0);
    });

    test("retourne la somme de deux nombres séparés par une virgule", () => {
        expect(stringCalculator("1,2")).toBe(3);
    });

    test("retourne le nombre passé en param si un seul nombre est donné", () => {
        expect(stringCalculator("1")).toBe(1);
    });

    test("retourne le resultat de plusieurs nombres inconnus -> 36", () => {
        expect(stringCalculator("1,6,8,9,12")).toBe(36);
    });

    test("Fais le tri pour ne garder que les nombres et affiche le resultat", () => {
        expect(stringCalculator("1\n2,3")).toBe(6);
    });

    test("lève une erreur", () => {
        expect(() => {
            stringCalculator("1,\n")
        }).toThrow("Entrée non valide");
    });

    test("supporte les points virgules au début du string", () => {
        expect(stringCalculator("//;\n1;2")).toBe(3);
    });

    test("lève une rreur si un ou plusieurs nombre est négatif et les affiche", () => {
        const negativeNumber = [-3, -7];
        expect(() => {
            stringCalculator("1, -3, 5, -7");
        }).toThrow("Un ou plusieurs nombres negatif " + negativeNumber);
    });

    
});

