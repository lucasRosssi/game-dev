import { styles } from "../styles";

const Hero = () => {
  return (
    <section className="relative w-full h-fit mx-auto">
      <div className={`inset-0 pt-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5`}>
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915EFF]" />
          <div className="w-1 sm:h-20 h-12 violet-gradient" />
        </div>

        <div>
          <h1 className={`${styles.heroHeadText} text-white pixel-text`}>
            Hi, I'm <span className="text-[#915EFF] pixel-text">Lucas</span>
          </h1>
        </div>
      </div>
    </section>
  );
};

export default Hero;
