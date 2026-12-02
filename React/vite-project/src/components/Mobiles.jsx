import Card from "./Card";

function Mobiles(){
    return(
        <>
        <h1>Mobiles</h1>
        <div className="cont">
        <Card name="vivo" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX3STJYdghSNlr74OeWMDyx6XRGV04G137I1JnIHNksA&s=10" price="₹36,000.00"/>
        <Card name="Apple" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUMFRZRkkns4M2jmjGxOZprax3knZairil1EpOf9zysw&s=10" price="₹1,26,990.00"/>
        <Card name="Oppo" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZKe9QRG9yN1Fd-al_UXO47alSZ83EzKTzNRP9e9Q8Iw&s" price="₹1,26,999.00"/>
        </div>
        </>
    )
}
 
export default Mobiles;