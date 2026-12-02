import Card from "./Card";

function BigDeals() {
    return (
        <>
            <section className="bigdeals-wrapper">
                <div className="bigdeals-panel">
                    <h2 className="bigdeals-heading">Value 365</h2>
                    <div className="bigdeals-grid">
                        <Card
                            id={1}
                            variant="bigdeal"
                            alt="Bathroom racks"
                            label="Bathroom racks"
                            image="https://rukminim2.flixcart.com/fk-p-flap/1580/2380/image/f879c080ec2e322c.jpg?q=60"
                        />
                        <Card
                            id={2}
                            variant="bigdeal"
                            alt="Electrical wires"
                            label="Electrical wires"
                            image="https://rukminim2.flixcart.com/fk-p-flap/1580/2380/image/d46355b9c6d88828.jpg?q=60"
                        />
                        <Card
                            id={3}
                            variant="bigdeal"
                            alt="Inverter battery"
                            label="Inverter battery"
                            image="https://rukminim2.flixcart.com/fk-p-flap/1580/2380/image/656cfaa9bb7431ce.jpg?q=60"
                        />
                    </div>
                </div>
            </section>
        </>
    );
}

export default BigDeals;