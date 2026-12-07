import VariableProximity, { type VariableProximityProps } from './reactbits/VariableProximity';

export type ProximityVariant = 'display' | 'heading' | 'subheading' | 'body' | 'label';

interface ProximityTextProps extends Omit<VariableProximityProps, 'label'> {
  label: string;
  variant?: ProximityVariant;
}

const VARIANT_PRESETS: Record<
  ProximityVariant,
  Pick<
    VariableProximityProps,
    'fromFontVariationSettings' | 'toFontVariationSettings' | 'radius' | 'falloff' | 'smoothing' | 'scale'
  >
> = {
  display: {
    fromFontVariationSettings: "'wght' 800, 'opsz' 36",
    toFontVariationSettings: "'wght' 1000, 'opsz' 96",
    radius: 130,
    falloff: 'gaussian',
    smoothing: 0.18,
    scale: 1.04,
  },
  heading: {
    fromFontVariationSettings: "'wght' 750, 'opsz' 24",
    toFontVariationSettings: "'wght' 1000, 'opsz' 64",
    radius: 110,
    falloff: 'gaussian',
    smoothing: 0.18,
    scale: 1.03,
  },
  subheading: {
    fromFontVariationSettings: "'wght' 600, 'opsz' 16",
    toFontVariationSettings: "'wght' 950, 'opsz' 36",
    radius: 90,
    falloff: 'gaussian',
    smoothing: 0.18,
    scale: 1,
  },
  body: {
    fromFontVariationSettings: "'wght' 350, 'opsz' 12",
    toFontVariationSettings: "'wght' 750, 'opsz' 24",
    radius: 85,
    falloff: 'gaussian',
    smoothing: 0.18,
    scale: 1,
  },
  label: {
    fromFontVariationSettings: "'wght' 500, 'opsz' 11",
    toFontVariationSettings: "'wght' 900, 'opsz' 20",
    radius: 75,
    falloff: 'gaussian',
    smoothing: 0.16,
    scale: 1,
  },
};

/**
 * Portfolio-tuned wrapper around React Bits <VariableProximity /> providing
 * consistent optical-size and weight proximity presets across all text roles.
 */
export default function ProximityText({
  label,
  variant = 'body',
  ...overrides
}: ProximityTextProps) {
  const preset = VARIANT_PRESETS[variant];
  return <VariableProximity label={label} {...preset} {...overrides} />;
}
