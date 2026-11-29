import { styles } from "../styles";
import { resumeUrl } from "../constants";
import LinkButton from "./LinkButton";

const Hero = () => {
  return (
    <section className="relative w-full h-fit mx-auto">
      <div className={`inset-0 pt-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5`}>
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915EFF]" />
          <div className="w-1 sm:h-80 h-64 violet-gradient" />
        </div>

        <div>
          <h1 className={`${styles.heroHeadText} text-white pixel-text`}>
            Hi, I'm <span className="text-[#915EFF] pixel-text">Lucas</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2`}>Gameplay Programmer · Unreal Engine 5 (C++ &amp; Blueprints)</p>
          <dl className="mt-6 space-y-1 text-white-100">
            <div className="flex flex-wrap gap-x-2">
              <dt className="pixel-text text-[#915EFF]">Class:</dt>
              <dd>Gameplay Programmer</dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="pixel-text text-[#915EFF]">Main skills:</dt>
              <dd>Gameplay Ability System (GAS) · Multiplayer · Game AI · UI</dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href={resumeUrl} label="Resume" />
            <LinkButton href="#projects" label="Projects" />
            <LinkButton href="#contact" label="Contact" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
