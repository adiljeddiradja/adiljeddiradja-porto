"use client";

interface MarqueeProps {
  text: string;
  bgColor?: string;
  textColor?: string;
}

export default function Marquee({
  text,
  bgColor = "bg-foreground",
  textColor = "text-background",
}: MarqueeProps) {
  const repeatedText = `${text} • `.repeat(10);

  return (
    <div
      className={`marquee-container ${bgColor} ${textColor} border-y-2 border-border py-2 md:py-3`}
    >
      <div className="marquee-content">
        <span className="font-serif text-xl md:text-2xl font-black uppercase tracking-tight px-3">
          {repeatedText}
        </span>
        <span className="font-serif text-xl md:text-2xl font-black uppercase tracking-tight px-3">
          {repeatedText}
        </span>
      </div>
    </div>
  );
}
