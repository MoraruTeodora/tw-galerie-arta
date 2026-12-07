// Validare pe server: datele de la client nu sunt niciodată de încredere.
// Valorile fixe trebuie să fie identice cu cele din frontend/src/constants.js.
export const TIPURI = ["Painting", "Sculpture", "Photography"];

export const CATEGORII = [
    "Modern",
    "Classic",
    "Contemporary",
    "Baroque",
    "Surrealism",
];

const TITLU_MAX = 100;
const ARTIST_MAX = 100;
const AN_MIN = 1450;
const ADMINISTRATOR_IMPLICIT = "Teodora Moraru";

// Verifică un câmp text obligatoriu și îl pune curățat în date
function valideazaText(body, camp, max, erori, date) {
    const valoare = body[camp];

    if (typeof valoare !== "string" || valoare.trim() === "") {
        erori.push(`${camp} este obligatoriu`);
    } else if (valoare.trim().length > max) {
        erori.push(`${camp} are maximum ${max} de caractere`);
    } else {
        date[camp] = valoare.trim();
    }
}

// partial = true pentru PATCH (se verifică doar câmpurile trimise)
export function valideazaOpera(body, { partial = false } = {}) {
    const erori = [];
    const date = {};

    if (!partial || body.titlu !== undefined) {
        valideazaText(body, "titlu", TITLU_MAX, erori, date);
    }

    if (!partial || body.artist !== undefined) {
        valideazaText(body, "artist", ARTIST_MAX, erori, date);
    }

    if (!partial || body.an !== undefined) {
        const anCurent = new Date().getFullYear();

        if (!Number.isInteger(body.an) || body.an < AN_MIN || body.an > anCurent) {
            erori.push(`an trebuie să fie un număr întreg între ${AN_MIN} și ${anCurent}`);
        } else {
            date.an = body.an;
        }
    }

    if (!partial || body.tip !== undefined) {
        const tip = body.tip ?? "Painting";

        if (!TIPURI.includes(tip)) {
            erori.push(`tip trebuie să fie una din: ${TIPURI.join(", ")}`);
        } else {
            date.tip = tip;
        }
    }

    if (!partial || body.categorie !== undefined) {
        const categorie = body.categorie ?? "Modern";

        if (!CATEGORII.includes(categorie)) {
            erori.push(`categorie trebuie să fie una din: ${CATEGORII.join(", ")}`);
        } else {
            date.categorie = categorie;
        }
    }

    if (!partial || body.imagine !== undefined) {
        valideazaText(body, "imagine", 255, erori, date);
    }

    if (body.expusa !== undefined) {
        if (typeof body.expusa !== "boolean") {
            erori.push("expusa trebuie să fie true sau false");
        } else {
            date.expusa = body.expusa;
        }
    } else if (!partial) {
        date.expusa = false;
    }

    if (body.administrator !== undefined) {
        valideazaText(body, "administrator", 100, erori, date);
    } else if (!partial) {
        date.administrator = ADMINISTRATOR_IMPLICIT;
    }

    return { erori, date };
}

// Id-urile din adresă vin ca text; se acceptă doar numere întregi pozitive
export function parseId(value) {
    const id = Number(value);
    return Number.isInteger(id) && id > 0 ? id : null;
}
