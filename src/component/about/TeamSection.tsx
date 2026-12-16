import React from "react";
import { motion } from "framer-motion";
import OptimizedImage from "../common/OptimizedImage";
import "../../css/about/team-section.css";

import { team } from "../../data/team";
import Link from "../common/PageLink";

const TeamSection: React.FC = () => {
  return (
    <section className="team-section">
      <div className="team-container">
        <motion.div
          className="team-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div className="team-badge">
            <span className="team-badge-dot" />
            <span className="team-badge-text">Meet the Team</span>
          </motion.div>

          <h2 className="team-headline">
            The People Behind
            <span className="team-gradient-text"> 47 Accountants</span>
          </h2>

          <p className="team-subheadline">
            Meet the people who oversee your accounting work, coordinate enquiries and support the technology behind our services.
          </p>
        </motion.div>

        <div className="team-grid">
          {team.map((member, index) => (
            <motion.div
              key={index}
              id={member.id}
              className="team-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="team-image-wrapper">
                <OptimizedImage
                  src={member.image}
                  alt={member.name}
                  className="team-image"
                  width={600}
                  height={720}
                  sizes="(max-width: 680px) 100vw, (max-width: 1050px) 50vw, 33vw"
                />
              </div>
              <div className="team-info">
                <h3 className="team-name"><Link style={{ color: "inherit", textDecoration: "none" }} to={"/team/" + member.id}>{member.name}</Link></h3>
                <p className="team-role">{member.role}</p>
                <Link className="team-profile-link" to={"/team/" + member.id} aria-label={"View profile for " + member.name}>View profile →</Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
