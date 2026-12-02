import Card from "./Card";

function BrandsInSpotlight() {
    return (
        <>
            <section className="spotlight-section">
                <h2 className="spotlight-heading">Brands in Spotlight</h2>
                <div className="spotlight-row">
                    <Card
                        id={1}
                        alt="Abros shoes"
                        image="https://rukminim2.flixcart.com/fk-p-flap/1600/2140/image/ec00ca6b13cb4157.png?q=60"
                    />
                    <Card
                        id={2}
                        alt="Style that lasts"
                        image="https://rukminim2.flixcart.com/fk-p-flap/1600/2140/image/a62adb6dc615df84.png?q=60"
                    />
                    <Card
                        id={3}
                        alt="Outrun yesterday"
                        image="https://rukminim2.flixcart.com/fk-p-flap/1600/2140/image/a3dd6465bb20019b.png?q=60"
                    />
                </div>

                <div className="spotlight-row spotlight-row-second">
                    <Card
                        id={4}
                        alt="Made to be heard"
                        image="https://rukminim2.flixcart.com/fk-p-flap/1000/1340/image/0085164df3a880ac.png?q=60"
                    />
                    <Card
                        id={5}
                        alt="Deal of the day"
                        image="https://rukminim2.flixcart.com/fk-p-flap/1000/1340/image/64bde0e448ae4011.png?q=60"
                    />
                    <Card
                        id={6}
                        alt="Hear every beat"
                        image="https://rukminim2.flixcart.com/fk-p-flap/1000/1340/image/0e70079172c17514.png?q=60"
                    />
                </div>
            </section>
        </>
    );
}

export default BrandsInSpotlight;