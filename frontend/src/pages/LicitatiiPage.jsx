import { useEffect, useState } from "react";
import LicitatieCard from "../components/LicitatieCard.jsx";
import { fetchOpere } from "../api.js";
import { LICITATII_INITIALE } from "../data/licitatii.js";
import styles from "./LicitatiiPage.module.css";

const CHEIE = "licitatii";

// Ofertele plasate se păstrează în browser; fără ele se pornește de la datele din cod
function citesteLicitatii() {
    try {
        const salvate = localStorage.getItem(CHEIE);
        return salvate ? JSON.parse(salvate) : LICITATII_INITIALE;
    } catch {
        return LICITATII_INITIALE;
    }
}

function salveazaLicitatii(lista) {
    try {
        localStorage.setItem(CHEIE, JSON.stringify(lista));
    } catch {
        // dacă browserul nu permite salvarea, ofertele rămân doar în pagină
    }
}

export default function LicitatiiPage() {
    const [licitatii, setLicitatii] = useState(citesteLicitatii);
    const [opere, setOpere] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Momentul în care s-a deschis pagina; decide ce licitații sunt active
    const [acum] = useState(() => Date.now());

    
    useEffect(() => {
        let ignore = false;

        async function load() {
            try {
                const data = await fetchOpere();
                if (!ignore) setOpere(data);
            } catch (err) {
                if (!ignore) setError(err.message);
            } finally {
                if (!ignore) setLoading(false);
            }
        }

        load();

        return () => {
            ignore = true;
        };
    }, []);

    function handleBid(licitatie, oferta) {
        const noua = licitatii.map((l) =>
            l.id === licitatie.id ? { ...l, oferte: [...l.oferte, oferta] } : l
        );

        setLicitatii(noua);
        salveazaLicitatii(noua);
    }

    function handleReset() {
        setLicitatii(LICITATII_INITIALE);
        salveazaLicitatii(LICITATII_INITIALE);
    }

    return (
        <section>
            <h2>Auctions</h2>

            {loading && (
                <p className="info" data-testid="loading">
                    Loading the auctions...
                </p>
            )}

            {error && (
                <p className="error" data-testid="error">
                    Could not load the artworks: {error}. Is the backend (<code>npm run dev</code> in <code>backend/</code>) running?
                </p>
            )}

            {!loading && !error && (
                <>
                    <div className={styles.list} data-testid="auction-list">
                        {licitatii.map((licitatie) => (
                            <LicitatieCard
                                key={licitatie.id}
                                licitatie={licitatie}
                                opera={opere.find((o) => o.id === licitatie.operaId)}
                                acum={acum}
                                onBid={handleBid}
                            />
                        ))}
                    </div>

                    <button type="button" className={styles.reset} onClick={handleReset}>
                        Reset demo bids
                    </button>
                </>
            )}
        </section>
    );
}
