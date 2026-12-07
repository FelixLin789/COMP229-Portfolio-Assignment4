// Logo.jsx — custom site logo: a hexagon with my initials "WL", drawn with SVG.

function Logo({ size = 40 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 100 100">
            <polygon
                points="50,4 92,27 92,73 50,96 8,73 8,27"
                fill="#6888d2"
                stroke="#291484"
                strokeWidth="6"
            />
            <text
                x="50"
                y="62"
                textAnchor="middle"
                fontSize="34"
                fontWeight="700"
                fill="#ffffff"
            >
                WL
            </text>
        </svg>
    );
}

export default Logo;