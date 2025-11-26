interface PriceCardProps {
    title: string;
    price: string | number;
    description: string;
}



function PriceCard({ title, price, description }: PriceCardProps) {
    return (
        <div className="card">
            <h2 className="card-title">{title}</h2>
            <p className="card-price">R$ {price}</p>
            <p className="card-description">{description}</p>
        </div>
    );
}

export default PriceCard;
