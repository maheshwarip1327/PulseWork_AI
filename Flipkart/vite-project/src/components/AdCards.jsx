import Card from "./Card";

function AdCards() {
    return (
        <>
            <div className="ad-container">
                <Card
                    id={1}
                    alt="Skincare"
                    image="https://rukminim2.flixcart.com/fk-p-flap/1600/2140/image/05a4abeabbe23018.png?q=60"
                />
                <Card
                    id={2}
                    alt="Coconut"
                    image="https://rukminim2.flixcart.com/fk-p-flap/1600/2140/image/a2380d6006e41490.png?q=60"
                />
                <Card
                    id={3}
                    alt="TV"
                    image="https://rukminim2.flixcart.com/fk-p-flap/1600/2140/image/1dc063364d996f0e.png?q=60"
                />
            </div>
        </>
    );
}

export default AdCards;