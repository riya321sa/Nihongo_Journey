import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

interface CardComponentProps {
  image: string;
  title: string;
  description: string;
  link?: string;
  externalLink?: string;
  className?: string;
  onCardClick?: (url: string, title: string) => void; // Updated to accept title
}

const CardComponent = ({
  image,
  title,
  description,
  link,
  externalLink,
  className,
  onCardClick, // Add onCardClick here
}: CardComponentProps) => {
  const cardContent = (
    <div className={cn("h-full glass-card", className)}>
      <div className="relative overflow-hidden aspect-video rounded-t-xl">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2 group-hover:text-indigo-600 transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground line-clamp-2 min-h-0">{description}</p>
        <div className="mt-4">
          <span className="inline-block text-sm font-medium text-indigo-600 before:content-[''] before:block before:w-12 before:h-1 before:rounded before:bg-indigo-600 before:mb-2 transform before:transition-all before:duration-300 group-hover:before:w-full">
            {link || externalLink ? "Learn More" : ""}
          </span>
        </div>
      </div>
    </div>
  );

  const wrapperClassName =
    "group h-full block transform transition-all duration-500 hover:-translate-y-2";

  return onCardClick && externalLink ? ( // If onCardClick is provided and there's an externalLink
    <div
      onClick={() => onCardClick(externalLink, title)}
      className={wrapperClassName + " cursor-pointer"} // Add cursor-pointer for visual feedback
    >
      {cardContent}
    </div>
  ) : link ? (
    <Link to={link} className={wrapperClassName}>
      {cardContent}
    </Link>
  ) : externalLink ? (
    <a
      href={externalLink}
      target="_blank"
      rel="noopener noreferrer"
      className={wrapperClassName}
    >
      {cardContent}
    </a>
  ) : (
    <div className={wrapperClassName}>{cardContent}</div>
  );
};

export default CardComponent;
