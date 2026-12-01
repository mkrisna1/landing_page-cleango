import Image from 'next/image';
const assets = {
  calendar: '59901',
  clock: '43d15',
  faq: '8bf6e',
} as const;

export type IconName = keyof typeof assets;
export function Icon({
  name,
  className = '',
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <Image
      className={('icon block shrink-0 ' + className).trim()}
      width={20}
      height={20}
      src={`/assets/${assets[name]}.svg`}
      alt=""
      aria-hidden="true"
    />
  );
}
