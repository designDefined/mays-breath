const circleRadius = 6;
const circleGap = 12;
const stageWidth = 528;
const stageHeight = 240;
const circleDiameter = circleRadius * 2;
const circleClusterWidth = circleDiameter * 3 + circleGap * 2;
const firstCenter = (stageWidth - circleClusterWidth) / 2 + circleRadius;
const circleCenters = [
  firstCenter,
  firstCenter + circleDiameter + circleGap,
  firstCenter + (circleDiameter + circleGap) * 2,
];

export const Flower = () => {
  return (
    <svg
      className="circle-stage"
      viewBox={`0 0 ${stageWidth.toString()} ${stageHeight.toString()}`}
      role="img"
      aria-label="Three distorted white circles"
    >
      <defs>
        <filter id="circle-distortion" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.026 0.042" numOctaves="3" seed="8" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4.5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>

      <g filter="url(#circle-distortion)">
        {circleCenters.map(cx => (
          <circle key={cx} cx={cx} cy={stageHeight / 2} r={circleRadius} fill="white" />
        ))}
      </g>
    </svg>
  );
};
