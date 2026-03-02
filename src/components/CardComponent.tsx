import React from "react";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

interface CardComponentProps {
  image: string;
  title: string;
  description?: string;
  link?: string;
  externalLink?: string;
  linkText?: string;
  className?: string;
  imageFit?: "cover" | "contain";
  imageOnly?: boolean;
  imageOnlyHeight?: string;
  imageContainerHeight?: string;
  imageTitleAlign?: "left" | "center";
  imageOnlyTitleClass?: string;
  descriptionClassName?: string;
  onCardClick?: (url: string, title: string) => void;
}

const CardComponent: React.FC<CardComponentProps> = ({
  image,
  title,
  description,
  link,
  externalLink,
  linkText,
  className,
  imageFit = "cover",
  imageOnly = false,
  imageOnlyHeight = "h-64 sm:h-80 md:h-96",
  imageContainerHeight,
  imageTitleAlign = "center",
  imageOnlyTitleClass,
  descriptionClassName,
  onCardClick,
}: CardComponentProps) => {
  const cardContent = (
    <div className={cn("h-full glass-card select-none flex flex-col", className)}>
      {imageOnly ? (
        <div
          className={`relative overflow-hidden rounded-xl ${imageOnlyHeight} bg-gray-50 flex items-center justify-center`}
        >
          <img
            src={image}
            alt={title}
            className={
              imageFit === "contain"
                ? "max-h-full max-w-full object-contain"
                : "w-full h-full object-cover"
            }
          />

          {(externalLink || link) && (
            <a
              href={externalLink || link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="absolute top-3 right-3 bg-white/90 hover:bg-white text-gray-800 px-2 py-1 rounded-md text-xs font-semibold shadow-sm border border-gray-300"
            >
              Open
            </a>
          )}

          <div
            className={`absolute top-3 ${
              imageTitleAlign === "left"
                ? "left-3 translate-x-0"
                : "left-1/2 -translate-x-1/2"
            } text-sm font-semibold ${imageOnlyTitleClass ?? "px-3 py-1"} bg-black/50 text-white rounded-md`}
          >
            {title}
          </div>
        </div>
      ) : (
        <>
          {imageFit === "contain" ? (
            <div
              className={`relative overflow-hidden rounded-t-xl flex items-center justify-center bg-gray-50 ${imageContainerHeight || "h-64"}`}
            >
              <img
                src={image}
                alt={title}
                className="max-h-full w-auto object-contain transition-transform duration-300 ease-out"
              />
            </div>
          ) : (
            <div className="relative overflow-hidden h-56 rounded-t-xl">
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </div>
          )}

          <div className="p-4 sm:p-6 flex flex-col flex-grow">
            <h3 className="text-lg sm:text-xl font-semibold mb-2 group-hover:text-indigo-600 transition-colors">
              {title}
            </h3>
            {description && (
              <p
                className={cn(
                  "text-muted-foreground min-h-0 flex-grow",
                  descriptionClassName,
                )}
              >
                {description}
              </p>
            )}
            <div className="mt-4">
              <span className="inline-block text-sm font-medium text-indigo-600 before:content-[''] before:block before:w-12 before:h-1 before:rounded before:bg-indigo-600 before:mb-2 transform before:transition-all before:duration-300 group-hover:before:w-full">
                {link || externalLink ? linkText || "Learn More" : ""}
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );

  const wrapperClassName = "group h-full block";

  if (onCardClick && externalLink) {
    return (
      <div
        onClick={() => onCardClick(externalLink, title)}
        className={wrapperClassName + " cursor-pointer"}
      >
        {cardContent}
      </div>
    );
  }

  if (link) {
    return (
      <Link to={link} className={wrapperClassName}>
        {cardContent}
      </Link>
    );
  }

  if (externalLink) {
    return (
      <a
        href={externalLink}
        target="_blank"
        rel="noopener noreferrer"
        className={wrapperClassName}
      >
        {cardContent}
      </a>
    );
  }

  return <div className={wrapperClassName}>{cardContent}</div>;
};

export default CardComponent;
