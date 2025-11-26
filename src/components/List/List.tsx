import React from "react";


// Interface do item
interface Item {
    id: number;
    name: string;
}

// Interface das props
interface ListProps {
    items: Item[];
}

const ListComponent: React.FC<ListProps> = ({ items }) => {
    return (
        <ul className="list-container">
            {items.map((item) => (
                <li key={item.id} className="list-item">
                    {item.name}
                </li>
            ))}
        </ul>
    );
};

export default ListComponent;
