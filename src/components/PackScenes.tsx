import Image from "next/image";
import type { Copy } from "@/lib/copy";

// "alt" is the copy key of the image description, so it follows the page language.
const SCENES = [
  {
    src: "/brand/range/protein.jpg",
    width: 980,
    height: 1400,
    alt: "altTub",
    frame: "aspect-[3/4]",
  },
  {
    src: "/brand/range/water.jpg",
    width: 524,
    height: 1400,
    alt: "altBottle",
    frame: "aspect-[3/4]",
  },
  {
    src: "/brand/range/meal.jpg",
    width: 1200,
    height: 990,
    alt: "altPouch",
    frame: "aspect-[5/4]",
  },
  {
    src: "/brand/range/homes.jpg",
    width: 1492,
    height: 776,
    alt: "altRange",
    frame: "aspect-[16/10]",
  },
] as const;

export function PackScene({
  t,
  index,
  background,
}: {
  t: Copy;
  index: number;
  background: string;
}) {
  const scene = SCENES[index] ?? SCENES[0];

  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-[28px] ${scene.frame} lg:aspect-auto`}
      style={{ backgroundColor: background }}
    >
      <Image
        src={scene.src}
        alt={t[scene.alt]}
        fill
        sizes="(max-width: 1023px) 92vw, 420px"
        className="object-contain"
      />
    </div>
  );
}
