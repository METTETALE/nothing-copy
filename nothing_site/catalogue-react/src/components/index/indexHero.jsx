import './indexHero.css';

function IndexHero() {
    return (
        <>
            <section className="screen bg-image1 text-primary flex items-end" id="hero">
                <article className="h-half-screen box-shadow w-screen flex items-end justify-start pl-2 pb-2">
                    <div>
                        <p className="font-ndot-bold text-xl uppercase">
                            Headphone ( 1 ) Pro</p>
                        <h1 className="font-ntype82 font-thin text-5xl">
                            Une précision de studio pour<br /> notre casque le plus abouti.</h1>
                        <button className="font-ndot-bold text-sm uppercase primary">
                            Découvrir &rarr;
                        </button>
                    </div>
                </article>
            </section>
        </>
    )
}

export default IndexHero;