// Logica licitațiilor: funcții pure, fără React.
// Oferta curentă se calculează din lista de oferte, nu se stochează separat.

export function ofertaCurenta(licitatie) {
    return licitatie.oferte.reduce(
        (max, o) => Math.max(max, o.suma),
        licitatie.pretStart
    );
}

export function ofertaMinima(licitatie) {
    // Prima ofertă poate fi egală cu prețul de start, următoarele trebuie să urce.
    return licitatie.oferte.length === 0
        ? licitatie.pretStart
        : ofertaCurenta(licitatie) + licitatie.pasMinim;
}

export function castigator(licitatie) {
    if (licitatie.oferte.length === 0) return null;
    return licitatie.oferte.reduce((best, o) => (o.suma > best.suma ? o : best));
}

export function licitatieActiva(licitatie, acum) {
    return acum < new Date(licitatie.incheiere).getTime();
}

// Întoarce un mesaj de eroare sau un șir gol dacă oferta este validă.
export function valideazaOferta(licitatie, ofertant, suma, acum) {
    if (!licitatieActiva(licitatie, acum)) return "This auction has ended.";
    if (!ofertant.trim()) return "Your name is required.";
    if (!Number.isFinite(suma)) return "The bid must be a number.";
    if (suma < ofertaMinima(licitatie)) {
        return `The minimum bid is ${formatSuma(ofertaMinima(licitatie))}.`;
    }
    return "";
}

const FORMAT = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
});

export function formatSuma(suma) {
    return FORMAT.format(suma);
}

export function formatData(iso) {
    return new Date(iso).toLocaleString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}
