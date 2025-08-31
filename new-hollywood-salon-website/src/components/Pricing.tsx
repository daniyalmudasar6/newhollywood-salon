import React from 'react';

const Pricing: React.FC = () => {
    const services = [
        { name: 'Haircut', price: 1500 },
        { name: 'Hair Coloring', price: 3000 },
        { name: 'Facial', price: 2000 },
        { name: 'Manicure', price: 1000 },
        { name: 'Pedicure', price: 1200 },
        { name: 'Hair Styling', price: 2500 },
    ];

    return (
        <div>
            <h2>Pricing</h2>
            <ul>
                {services.map((service) => (
                    <li key={service.name}>
                        {service.name}: {service.price} PKR
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Pricing;