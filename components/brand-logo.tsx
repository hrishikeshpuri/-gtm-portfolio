const colors = {
  primary: { ink: "#A04D5B", outline: "#FFF9F5" },
  dark: { ink: "#292329", outline: "#FFF9F5" },
  light: { ink: "#F5DFDF", outline: "#292329" },
};

const nodes = [[0, -40], [38, -13], [24, 34], [-24, 34], [-38, -13]];

export function BrandLogo({ size = 42, variant = "primary", animate = false }: {
  size?: number;
  variant?: keyof typeof colors;
  animate?: boolean;
}) {
  const { ink, outline } = colors[variant];

  return (
    <svg className="brand-logo" data-animate={animate || undefined} width={size} height={size} viewBox="0 0 110 110" aria-hidden="true" focusable="false">
      <g transform="translate(55 55)" fill="none" stroke={ink} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round">
        <g className="brand-network">
          <path className="brand-network-line" d="M0 -40 L38 -13 L24 34 H-24 L-38 -13 Z" />
          <path className="brand-network-line" d="M0 -40 V0 L38 -13 M0 0 L24 34 M0 0 L-24 34 M0 0 L-38 -13" strokeWidth={2} />
          <g fill={ink} stroke={outline} strokeWidth={1.5}>
            {nodes.map(([x, y]) => <circle className="brand-network-node" key={`${x},${y}`} cx={x} cy={y} r={5} />)}
          </g>
        </g>
        {animate && <circle className="brand-network-pulse" r={5} strokeWidth={2} opacity={0} />}
        <circle r={5} fill={ink} stroke={outline} strokeWidth={1.5} />
      </g>
    </svg>
  );
}
