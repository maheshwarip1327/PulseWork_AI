function Card(props) {
    if (props.variant === "bigdeal") {
    return (
        <div className="bigdeals-card">
            <div className="bigdeals-img-wrap">
                <img src={props.image} alt={props.alt || props.title} />
            </div>

            {props.title && (
                <h3 className="bigdeals-title">{props.title}</h3>
            )}

            {props.label && (
                <p className="bigdeals-label">{props.label}</p>
            )}
        </div>
    );
}
    if (props.alt && props.id >= 1 && props.id <= 6) {
    return (
        <div className="spotlight-card">
            <div className="spotlight-img-box">
                <img src={props.image} alt={props.alt} />
            </div>
        </div>
    );
}
    return (
        <div className="box">
            <img src={props.image} alt={props.title} />
            <h1>{props.title}</h1>
            <p>{props.rating}</p>
            <h2>{props.price}</h2>
            <del>{props.mrp}</del>
            <p>{props.offer}</p>
            {props.isHotDeal && <span>Hot Deal</span>}
        </div>
    );
}

export default Card;
