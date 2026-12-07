import { useState } from "react";
import {
    castigator,
    formatData,
    formatSuma,
    licitatieActiva,
    ofertaCurenta,
    ofertaMinima,
    valideazaOferta,
} from "../auctions.js";
import styles from "./LicitatieCard.module.css";

export default function LicitatieCard({ licitatie, opera, acum, onBid }) {
    const [ofertant, setOfertant] = useState("");
    const [suma, setSuma] = useState("");
    const [eroare, setEroare] = useState("");
    const [trimite, setTrimite] = useState(false);

    const activa = licitatieActiva(licitatie, acum);
    const castigatorCurent = castigator(licitatie);

    async function handleSubmit(e) {
        e.preventDefault();

        const sumaNumerica = suma.trim() === "" ? NaN : Number(suma);
        const mesaj = valideazaOferta(licitatie, ofertant, sumaNumerica, acum);

        if (mesaj) {
            setEroare(mesaj);
            return;
        }

        setEroare("");
        setTrimite(true);

        try {
            await onBid(licitatie, {
                ofertant: ofertant.trim(),
                suma: sumaNumerica,
            });
            setSuma("");
        } catch (err) {
            setEroare(err.message);
        } finally {
            setTrimite(false);
        }
    }

    return (
        <article
            className={activa ? styles.card : `${styles.card} ${styles.ended}`}
            data-testid="auction"
            data-id={licitatie.id}
        >
            {opera && (
                <img src={opera.imagine} alt={opera.titlu} className={styles.imagine} />
            )}

            <div className={styles.body}>
                <div className={styles.head}>
                    <h3>{opera ? opera.titlu : `Artwork ${licitatie.operaId}`}</h3>
                    <span className={activa ? styles.live : styles.over}>
                        {activa ? "Live" : "Ended"}
                    </span>
                </div>

                {opera && <p className={styles.artist}>{opera.artist}, {opera.an}</p>}

                <dl className={styles.facts}>
                    <dt>Starting price</dt>
                    <dd>{formatSuma(licitatie.pretStart)}</dd>

                    <dt>{activa ? "Current bid" : "Winning bid"}</dt>
                    <dd className={styles.current} data-testid="current-bid">
                        {formatSuma(ofertaCurenta(licitatie))}
                    </dd>

                    {activa ? (
                        <>
                            <dt>Minimum next bid</dt>
                            <dd>{formatSuma(ofertaMinima(licitatie))}</dd>
                        </>
                    ) : (
                        <>
                            <dt>Winner</dt>
                            <dd>{castigatorCurent ? castigatorCurent.ofertant : "No bids"}</dd>
                        </>
                    )}

                    <dt>Bids placed</dt>
                    <dd>{licitatie.oferte.length}</dd>

                    <dt>{activa ? "Ends" : "Ended"}</dt>
                    <dd>{formatData(licitatie.incheiere)}</dd>
                </dl>

                {activa ? (
                    <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="bid-form">
                        <label>
                            Your name
                            <input
                                type="text"
                                value={ofertant}
                                onChange={(e) => {
                                    setOfertant(e.target.value);
                                    setEroare("");
                                }}
                                placeholder="E.g.: Maria Ionescu"
                                data-testid="bid-name"
                            />
                        </label>

                        <label>
                            Your bid (€)
                            <input
                                type="number"
                                value={suma}
                                onChange={(e) => {
                                    setSuma(e.target.value);
                                    setEroare("");
                                }}
                                placeholder={String(ofertaMinima(licitatie))}
                                data-testid="bid-amount"
                            />
                        </label>

                        {eroare && (
                            <p className="error" data-testid="bid-error">
                                {eroare}
                            </p>
                        )}

                        <button type="submit" disabled={trimite} data-testid="bid-submit">
                            {trimite ? "Placing bid..." : "Place bid"}
                        </button>
                    </form>
                ) : (
                    <p className="info">Bidding is closed for this artwork.</p>
                )}

                <h4>Bid history</h4>
                <ol className={styles.history} data-testid="bid-history">
                    {[...licitatie.oferte].reverse().map((o, i) => (
                        <li key={`${o.ofertant}-${o.suma}-${i}`}>
                            <span>{o.ofertant}</span>
                            <strong>{formatSuma(o.suma)}</strong>
                        </li>
                    ))}
                </ol>
            </div>
        </article>
    );
}
