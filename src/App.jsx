export default function App() {
  const width = 400;
  const height = 400;
  const recto = { x: 100, y: 100, width: 250, height: 30, fill: "orange" };
  const rectp = { x: 100, y: 200, width: 200, height :30, fill: "purple" };
  const rectpi = { x: 100, y: 300, width: 100, height :30, fill: "pink"};
  return (
    <svg width={width} height={height}>
        <g>
      <rect
        x={recto.x}
        y={recto.y}
        width={recto.width}
        height={recto.height}
        fill={recto.fill}
        stroke={recto.stroke}
      />
      <rect
        x={rectp.x}
        y={rectp.y}
        width={rectp.width}
        height={rectp.height}
        fill={rectp.fill}
        stroke={rectp.stroke}
        />
    <rect
        x={rectpi.x}
        y={rectpi.y}
        width={rectpi.width}
        height={rectpi.height}
        fill={rectpi.fill}
        stroke={rectpi.stroke}
        />
        <line x1="100" y1="50"x2="100"y2="500"stroke ="black"
      />
        <line x1="85" y1="115"x2="100"y2="115"stroke ="black"
        />
        <line x1="85" y1="215"x2="100"y2="215"stroke ="black"
        />
        <line x1="85" y1="315" x2="100"y2="315"stroke="black"
        />
        <text
            x="65" 
            y="120" 
            fontsize="5"
            fill="black"
            stroke="black"
            strokewidth="0.1"
        >
            A
        </text>
        
        <text
            x="65" 
            y="220" 
            fontsize="5"
            fill="black"
            stroke="black"
            strokewidth="0.1"
        >
            B
        </text>
        
        <text
            x="65" 
            y="320" 
            fontsize="5"
            fill="black"
            stroke="black"
            strokewidth="0.1"
        >
            C
        </text>
        </g>
    </svg>
  );
};
