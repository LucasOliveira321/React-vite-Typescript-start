interface CardProps {
    children: React.ReactNode;
    style?: React.CSSProperties;
}

const Card: React.FC<CardProps> = ({ children, style }) => (
    <div style={{
        backgroundColor: '#fff',
        borderRadius: '8px',
        boxShadow: `
            0 2px 4px rgba(0, 0, 0, 0.1),
            0 8px 16px rgba(0, 0, 0, 0.1)
        `,
        padding: '10px',
        ...style
    }}>
        {children}
    </div>
);

export default Card;
