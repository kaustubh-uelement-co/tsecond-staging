import Image from 'next/image';

export default function ArrowLeft({ className = "w-5 h-5 md:w-6 md:h-6" }) {
  return (
    <Image
      src="/blogOPT/left.svg"
      alt="Scroll Left"
      width={24}
      height={24}
      className={className}
      style={{ width: 'auto', height: 'auto' }}
    />
  );
}
