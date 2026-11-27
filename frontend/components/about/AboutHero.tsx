import { FaArrowDown } from "react-icons/fa6";
import SplitHero, { HeroAccent } from "@/components/layout/SplitHero";
import Button, { buttonClasses } from "@/components/ui/Button";
import { site } from "@/data/site";
import ProfileCodeCard from "./ProfileCodeCard";

export default function AboutHero() {
  return (
    <SplitHero
      badge="About Me"
      title={
        <>
          The developer behind <HeroAccent>the code</HeroAccent>
        </>
      }
      description="I'm Arfan, a full stack developer who enjoys turning ideas into fast, reliable and good-looking web products."
      points={[
        "Frontend to backend",
        "Remote and on-site experience",
        "Clean, maintainable code",
      ]}
      actions={
        <>
          <Button href={site.resume} arrow={false} download>
            Download CV
          </Button>
          <a href="#experience" className={buttonClasses("ghost", "md")}>
            My experience
            <FaArrowDown className="size-3 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </>
      }
      aside={<ProfileCodeCard />}
    />
  );
}
