import { motion } from 'framer-motion';
import React from 'react';
import { Tilt } from 'react-tilt';
import { services } from '../constants';
import { SectionWrapper } from '../hoc';
import { styles } from '../styles';
import { fadeIn, textVariant } from '../utils/motion';

const ServiceCard = ({ index, title, logo, icon: Icon, logoOnWhite }) => (
  <Tilt className="xs:w-[250px] w-full">
    <motion.div
      variants={fadeIn('right', 'spring', index * 0.5, 0.75)}
      className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col"
      >
        {logo && logoOnWhite && (
          <div className="bg-white rounded-full h-16 w-16 border-2 border-white flex items-center justify-center">
            <img src={logo} alt={title} className="w-16 h-16 object-contain" loading="lazy" />
          </div>
        )}
        {logo && !logoOnWhite && <img src={logo} alt={title} className="w-16 h-16 object-contain" loading="lazy" />}
        {!logo && <Icon aria-hidden="true" className="w-16 h-16 text-white" />}

        <h3 className="text-white text-[20px] font-bold text-center">{title}</h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Backstory</p>
        <h2 className={styles.sectionHeadText}>About Me</h2>
      </motion.div>

      <motion.p
        variants={fadeIn('', '', 0.1, 1)}
        className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
      >
        I've always loved games, and even more, what's going on behind the scenes: why a hit feels heavy, how an enemy decides what to do next, what makes a reward worth chasing. That curiosity is what moved me from software engineering into game development, and it's why I gravitate to gameplay systems, the code that decides how a game actually feels to play.<br/><br/>

        I also always had fun breaking games: finding the bug, the wall I could clip through or the ability combo nobody planned for, and then trying to work out why it happened. These days I'm on the other side, tracking those bugs down before players find them.<br/><br/>

        Circle of the Elements started from a practical idea. Roguelikes are a genre I love, and their tight gameplay loop is something one developer can build and close without a whole studio behind them. The project has grown a lot since that first loop.<br/><br/>

        The games I'd love to help build are the ones I keep coming back to as a player: RPGs, roguelikes, looter and hero shooters, co-op games, soulslikes (a more recent favorite), and open worlds that reward exploration with side quests worth doing, instead of a map full of chores.
      </motion.p>

      <div className="mt-20 flex flex-wrap gap-10">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

const WrappedAbout = SectionWrapper(About, 'about');

export default WrappedAbout;
