import { ArrowDown } from "lucide-react";
type Props = {
  label: string;
  title: React.ReactNode;
  description: string;
  image: string;
  alt: string;
  target: string;
  action: string;
};
export default function PageHero({
  label,
  title,
  description,
  image,
  alt,
  target,
  action,
}: Props) {
  return (
    <header className="service-hero">
      <img src={"/images/" + image + ".webp"} fetchPriority="high" alt={alt} />
      <div className="journal-wrap">
        <p className="eyeline">{label}</p>
        <h1>{title}</h1>
        <p>{description}</p>
        <a className="hero-link" href={"#" + target}>
          {action}
          <ArrowDown size={17} />
        </a>
      </div>
    </header>
  );
}
