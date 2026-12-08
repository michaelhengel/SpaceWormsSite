export const SPECIMEN_SHAPES = [
  { id: 'standard', name: 'Standard', description: 'Circle head' },
  { id: 'brainiac', name: 'Brainiac', description: 'Long head' },
  { id: 'wotw', name: 'War of the Worlds', description: 'Triangle head' },
] as const;

export type SpecimenShape = typeof SPECIMEN_SHAPES[number]['id'];
export const SPECIMEN_VIEWS = ['Front', 'Macro', 'Profile', 'Texture'] as const;

const images = import.meta.glob<string>('../assets/specimens/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function specimenPhotos(shape: SpecimenShape, character: string): string[] {
  return SPECIMEN_VIEWS.map((view) => {
    const key = `../assets/specimens/${shape}_${character.toLowerCase()}_${view.toLowerCase()}.webp`;
    const image = images[key];
    if (!image) throw new Error(`Missing specimen image: ${key}`);
    return image;
  });
}
