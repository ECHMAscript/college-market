import Svg, { Line, Path, Polygon, Text as SvgText } from 'react-native-svg';
import type { School } from '@/data/types';
import { fonts, pennantColors } from '@/theme';

/** A felt pennant drawn from a college's short name, so any college can have one without a logo. */
export function Pennant({ school, width, tilt = 0 }: { school: School; width: number; tilt?: number }) {
  const { felt, text } = pennantColors[school.pennant % pennantColors.length];
  const letters = school.shortName.slice(0, 5).split('');
  const step = Math.min(50, 180 / letters.length);
  return (
    <Svg width={width} height={width * 0.44} viewBox="0 0 300 132" aria-hidden style={{ transform: [{ rotate: `${tilt}deg` }] }}>
      <Polygon points="16,15 298,71 16,127" fill="#000" opacity={0.22} />
      <Polygon points="12,8 294,64 12,120" fill={felt} />
      <Path d="M12 64 L294 64 L12 120 Z" fill="#000" opacity={0.07} />
      <Polygon points="12,8 32,12 32,116 12,120" fill={text} />
      <Line x1="12" y1="24" x2="1" y2="19" stroke={text} strokeWidth="4" strokeLinecap="round" />
      <Line x1="12" y1="104" x2="1" y2="109" stroke={text} strokeWidth="4" strokeLinecap="round" />
      {letters.map((c, i) => {
        // Letters shrink toward the tip to follow the taper.
        const size = Math.min(60, step * 1.3) * (1 - (i * 0.5) / letters.length);
        return (
          <SvgText key={i} x={64 + i * step * 0.92} y={64 + size * 0.36} fontSize={size} fontFamily={fonts.varsity}
            fill={text} stroke={text} strokeWidth={1.2} textAnchor="middle">
            {c}
          </SvgText>
        );
      })}
    </Svg>
  );
}
