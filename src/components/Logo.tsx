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
