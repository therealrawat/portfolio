interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  className?: string;
}

export default function ShinyText({
  text,
  disabled = false,
  speed = 4,
  className = '',
}: ShinyTextProps) {
  const animationDuration = `${speed}s`;

  return (
    <span
      className={`inline-block bg-clip-text text-transparent ${disabled
        ? 'text-[#141414]'
        : 'animate-shine bg-[linear-gradient(110deg,#5b5a57,45%,#141414,55%,#5b5a57)] bg-[length:250%_100%]'
        } ${className}`}
      style={{
        animationDuration,
      }}
    >
      {text}
    </span>
  );
}

