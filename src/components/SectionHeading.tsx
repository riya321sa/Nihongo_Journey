import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: React.ReactNode;
  center?: boolean;
  className?: string;
  underline?: boolean;
  titleClassName?: string;
  subtitleClassName?: string;
}

const SectionHeading = ({
  title,
  subtitle,
  center = false,
  className,
  underline = true,
  titleClassName,
  subtitleClassName,
}: SectionHeadingProps) => {
  return (
    <div className={cn("mb-8 w-full", center && "text-center", className)}>
      <h2
        className={cn(
          "font-bold text-sm sm:text-base md:text-xl",
          titleClassName,
        )}
      >
        <span className={cn("inline-block", underline && "relative pb-2")}>
          {title}
          {underline && (
            <motion.div
              className="absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-r from-indigo-600 to-purple-600"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "circOut" }}
              style={{ transformOrigin: "left" }}
            />
          )}
        </span>
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-3 max-w-5xl text-sm sm:text-base",
            center && "mx-auto",
            className?.includes("text-white")
              ? "text-white/90"
              : "text-muted-foreground",
            subtitleClassName,
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
