import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

const ScrollReveal = ({ children, className = "" }: Props) => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
