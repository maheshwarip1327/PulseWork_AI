import Card from "./Card";

function Watches() {
    return (
        <>
            <h1>Suggested For You</h1>
            <div className="cont">
                <Card
                    id={1}
                    rating="4.1 ★"
                    title="LIMESTONE Legacy Series Analog Watch"
                    price="₹428"
                    mrp="₹1,499"
                    offer="₹388 with Bank offer"
                    isHotDeal={false}
                    image="https://rukminim2.flixcart.com/image/612/612/xif0q/watch/z/r/u/1-rlx027-limestone-men-original-imahs2zwfhjsqnrf.jpeg?q=70"
                />
                <Card
                    id={2}
                    rating="4.1 ★"
                    title="OLEVS Analog Watch - For Men"
                    price="₹2,420"
                    mrp="₹6,999"
                    offer="₹2,148 with Bank offer"
                    isHotDeal={false}
                    image="https://rukminim2.flixcart.com/image/612/612/xif0q/watch/k/w/r/1-cif-s-g2859gh-qh-olevs-men-resized-original-imahbhqfhmstaazv.jpeg?q=70"
                />
                <Card
                    id={3}
                    rating="4.0 ★"
                    title="LOIS CARON Elegant Series Watch"
                    price="₹333"
                    mrp="₹1,299"
                    offer="₹294 with Bank offer"
                    isHotDeal={true}
                    image="https://rukminim2.flixcart.com/image/612/612/xif0q/watch/e/8/k/1-lcs-8395-lois-caron-men-women-original-imahjrkedp9nejjh.jpeg?q=70"
                />
                <Card
                    id={4}
                    rating="4.0 ★"
                    title="LIMESTONE Day & Date Function Watch"
                    price="₹317"
                    mrp="₹1,499"
                    offer="₹301 with Bank offer"
                    isHotDeal={true}
                    image="https://rukminim2.flixcart.com/image/612/612/xif0q/shopsy-watch/l/g/t/1-metal-wrist-watch-delton-men-original-imahh7erfsc4venx.jpeg?q=70"
                />
                <Card
                    id={5}
                    rating="4.2 ★"
                    title="Longbo Diamond Analog Watch"
                    price="₹1,902"
                    mrp="₹5,499"
                    offer="₹1,832 with Bank offer"
                    isHotDeal={false}
                    image="https://rukminim2.flixcart.com/image/612/612/xif0q/watch/0/a/k/1-stylish-trendy-water-resistant-party-wear-casual-decorative-original-imahmwygd9b6ecd4.jpeg?q=70"
                />
                <Card
                    id={6}
                    rating="4.1 ★"
                    title="LOIS CARON Green Dial Watch"
                    price="₹312"
                    mrp="₹1,399"
                    offer="₹296 with Bank offer"
                    isHotDeal={true}
                    image="https://rukminim2.flixcart.com/image/612/612/xif0q/watch/l/y/k/1-lcs-8392-lois-caron-men-women-resized-original-imahjrke9zshze8z.jpeg?q=70"
                />
            </div>
        </>
    )
}

export default Watches;
