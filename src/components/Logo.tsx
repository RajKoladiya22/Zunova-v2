import Image from "next/image";

type LogoProps = {
  tone?: "light" | "dark";
  className?: string;
  priority?: boolean;
};

export function Logo({ tone = "light", className = "", priority = false }: LogoProps) {
  const src = tone === "dark" ? "/brand/wordmark-on-dark.svg" : "/brand/wordmark.svg";
  return (
    <Image
      src={src}
      alt="Zunova"
      width={150}
      height={28}
      priority={priority}
      unoptimized
      className={`h-auto ${className ? className : "w-[132px] sm:w-[150px]"}`}
    />
  );
}

const LOCKUP = {
  x: -190,
  y: -140,
  width: 1536.64,
  height: 523.91,
  wordWidth: 1176.64,
  wordHeight: 213.91,
};

const CHAIN_NODES = [
  [108.95, 108.57, 129.6],
  [474.76, 22.43, 81],
  [577.97, 190.63, 97.2],
  [940.29, 190.63, 129.6],
  [1099.6, 22.8, 81],
] as const;

const CHAIN_NECKS = [
  "M 187.29 130.28 L 202.45 123.75 L 217.64 117.37 L 232.87 111.16 L 248.15 105.15 L 263.48 99.36 L 278.87 93.82 L 294.34 88.63 L 309.94 84.01 L 325.97 81.18 L 342.13 78.93 L 358.38 77.01 L 374.68 75.35 L 391.04 73.92 L 407.44 72.68 L 423.88 71.61 L 440.36 70.69 L 422.44 -5.41 L 407.28 1.13 L 392.09 7.50 L 376.86 13.71 L 361.58 19.72 L 346.25 25.52 L 330.86 31.05 L 315.39 36.24 L 299.78 40.87 L 283.76 43.69 L 267.59 45.95 L 251.35 47.86 L 235.05 49.52 L 218.69 50.95 L 202.29 52.20 L 185.85 53.27 L 169.37 54.18 Z",
  "M 464.74 80.85 L 470.45 84.63 L 476.02 88.49 L 481.44 92.45 L 486.69 96.51 L 491.75 100.69 L 496.58 105.01 L 501.11 109.51 L 505.15 114.32 L 507.61 120.10 L 509.57 126.18 L 511.23 132.44 L 512.67 138.84 L 513.91 145.37 L 514.98 151.99 L 515.91 158.71 L 516.69 165.51 L 583.33 124.62 L 577.62 120.84 L 572.05 116.97 L 566.63 113.01 L 561.38 108.95 L 556.32 104.77 L 551.49 100.45 L 546.96 95.95 L 542.92 91.14 L 540.46 85.37 L 538.50 79.29 L 536.84 73.03 L 535.40 66.62 L 534.16 60.10 L 533.09 53.48 L 532.16 46.76 L 531.38 39.96 Z",
  "M 631.43 237.54 L 646.28 234.07 L 661.13 230.80 L 675.98 227.74 L 690.83 224.92 L 705.67 222.37 L 720.52 220.14 L 735.37 218.33 L 750.22 217.22 L 765.07 218.33 L 779.92 220.14 L 794.77 222.37 L 809.62 224.92 L 824.46 227.74 L 839.31 230.80 L 854.16 234.07 L 869.01 237.54 L 869.01 143.72 L 854.16 147.19 L 839.31 150.46 L 824.46 153.52 L 809.62 156.34 L 794.77 158.89 L 779.92 161.12 L 765.07 162.93 L 750.22 164.04 L 735.37 162.93 L 720.52 161.12 L 705.67 158.89 L 690.83 156.34 L 675.98 153.52 L 661.13 150.46 L 646.28 147.19 L 631.43 143.72 Z",
  "M 1017.71 165.84 L 1020.59 158.62 L 1023.59 151.50 L 1026.71 144.51 L 1029.98 137.65 L 1033.41 130.95 L 1037.04 124.43 L 1040.91 118.15 L 1045.22 112.28 L 1050.86 107.67 L 1056.93 103.47 L 1063.25 99.51 L 1069.76 95.74 L 1076.44 92.12 L 1083.26 88.64 L 1090.21 85.27 L 1097.28 82.02 L 1040.58 28.20 L 1037.70 35.42 L 1034.70 42.54 L 1031.58 49.53 L 1028.31 56.39 L 1024.88 63.10 L 1021.26 69.61 L 1017.38 75.89 L 1013.07 81.76 L 1007.43 86.37 L 1001.36 90.57 L 995.04 94.53 L 988.53 98.30 L 981.85 101.92 L 975.03 105.41 L 968.08 108.77 L 961.01 112.02 Z",
];

export function PrimaryLogo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`relative block ${className}`}
      style={{ aspectRatio: `${LOCKUP.width} / ${LOCKUP.height}` }}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox={`${LOCKUP.x} ${LOCKUP.y} ${LOCKUP.width} ${LOCKUP.height}`}
        aria-hidden="true"
      >
        <g fill="#05615D">
          {CHAIN_NECKS.map((d) => (
            <path key={d} d={d} />
          ))}
          {CHAIN_NODES.map(([cx, cy, r]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
          ))}
        </g>
      </svg>
      <Image
        src="/brand/wordmark-on-dark.svg"
        alt=""
        width={150}
        height={28}
        unoptimized
        className="absolute h-auto"
        style={{
          left: `${((0 - LOCKUP.x) / LOCKUP.width) * 100}%`,
          top: `${((0 - LOCKUP.y) / LOCKUP.height) * 100}%`,
          width: `${(LOCKUP.wordWidth / LOCKUP.width) * 100}%`,
        }}
      />
    </span>
  );
}

export function Brandmark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/brand/brandmark.png"
      alt=""
      width={220}
      height={72}
      className={`h-auto w-[180px] ${className}`}
    />
  );
}
