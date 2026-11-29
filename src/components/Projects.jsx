import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import LinkButton from "./LinkButton";

const ProjectCard = ({ name, role, summary, contributions, tags, image, video, poster, mediaAlt, links }) => (
  <motion.div className="w-full" variants={fadeIn("up", "spring")}>
    <div className="gradient-border bg-tertiary p-5 rounded-2xl w-full">
      {image && (
        <img src={image} alt={mediaAlt} loading="lazy" className="w-full max-h-[570px] object-contain rounded-2xl bg-black" />
      )}
      {video && (
        <video
          src={video}
          poster={poster}
          aria-label={mediaAlt}
          className="w-full max-h-[570px] object-contain rounded-2xl"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
        />
      )}
      <h3 className="mt-5 text-white font-bold text-[24px]">{name}</h3>
      <p className="mt-1 text-white-100 text-[15px]">{role}</p>
      <p className="mt-3 text-secondary text-[15px]">{summary}</p>
      <h4 className="mt-5 text-white font-semibold">What I built</h4>
      <ul className="mt-2 ml-5 list-disc space-y-1 text-secondary text-[14px]">
        {contributions.map((contribution) => (
          <li key={contribution}>{contribution}</li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag.name} className="border border-secondary/30 rounded-full px-3 py-1 text-[13px]">
            <span className={tag.color}>{tag.name}</span>
          </span>
        ))}
      </div>
      {links.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-3">
          {links.map((link) => (
            <LinkButton key={link.url} href={link.url} label={link.label} />
          ))}
        </div>
      )}
    </div>
  </motion.div>
);

const Projects = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} `}>Quest Log</p>
        <h2 className={`${styles.sectionHeadText}`}>Projects</h2>
      </motion.div>

      <div className="mt-20 flex flex-col gap-7">
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Projects, "projects");
