import Svg, { Line, Path, Polygon, Text as SvgText } from 'react-native-svg';
import type { School } from '@/data/types';
import { fonts } from '@/theme';

/** A felt pennant drawn from a school's short name and colors, so any school can have one. */
export function Pennant({ school, width }: { school: School; width: number }) {
  const letters = school.shortName.slice(0, 5).split('');
  // Letters shrink toward the tip to follow the taper.
  const step = Math.min(50, 160 / letters.length);
  return (
    <Svg width={width} height={width * 0.46} viewBox="0 0 300 138" aria-label={`${school.shortName} pennant`} role="img" style={{ transform: [{ rotate: '-5deg' }] }}>
      <Polygon points="16,17 296,74 16,131" fill="#061630" opacity={0.28} />
      <Polygon points="12,10 292,67 12,124" fill={school.colors.dark} />
      <Path d="M12 67 L292 67 L12 124 Z" fill="#000" opacity={0.14} />
      <Polygon points="12,10 34,14.5 34,119.5 12,124" fill="#fff" />
      <Line x1="12" y1="24" x2="0" y2="18" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <Line x1="12" y1="110" x2="0" y2="116" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      {letters.map((c, i) => {
        const size = Math.min(62, step * 1.3) * (1 - (i * 0.52) / letters.length);
        return (
          <SvgText key={i} x={68 + i * step * 0.94} y={67 + size * 0.36} fontSize={size} fontFamily={fonts.varsity}
            fill="#fff" stroke="#fff" strokeWidth={1.2} textAnchor="middle">
            {c}
          </SvgText>
        );
      })}
    </Svg>
  );
}
