import Card from "./Card";

function Watches(){
    return(
        <>
        <h1>Watches</h1>
        <div className="cont">
        <Card name="Noise" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4gakhmetFqAg48g3LdFq7WSY6UFJky51KpSmjec3p-Q&s" price="₹1,259.00"/>
        <Card name="Boat" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAP_v-Ao915nZmhvDCLDc1-UF9XtA37QXqF1K6XRie0g&s=10" price="₹2,999.00"/>
        <Card name="Apple" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQdgTdEzy6olupXbt1ITyrmngKu6mQE-Fgj6M_XBuwSA&s=10" price="₹1,349.00"/>
        </div>
        </>
    )
}

export default Watches;