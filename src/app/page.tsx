"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import projects from "@/data/projects";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Database, Globe, Layers, GraduationCap,
  BriefcaseBusiness, Sparkles
} from "lucide-react";

const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const skills = [
  { name: "HTML & CSS", level: "Web fundamentals", icon: Code2, link: "https://developer.mozilla.org/en-US/docs/Web" },
  { name: "JavaScript", level: "Programming", icon: Code2, link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { name: "PHP & Laravel", level: "Backend development", icon: Layers, link: "https://laravel.com/docs" },
  { name: "MySQL", level: "Database", icon: Database, link: "https://dev.mysql.com/doc/" },
  { name: "React & Next.js", level: "Frontend development", icon: Globe, link: "https://nextjs.org/docs" },
  { name: "Git & GitHub", level: "Version control", icon: Github, link: "https://docs.github.com/" },
];

const navItems = [
  ["Tentang", "#about"],
  ["Keahlian", "#skills"],
  ["Proyek", "#projects"],
  ["Pengalaman", "#experience"],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <div className="noise" aria-hidden="true" />
      <header className="navbar">
        <a className="brand" href="#home" aria-label="Daffa, beranda">
          <span className="brand-mark">D.</span>
          <span>DAFFA<span className="muted">/DEV</span></span>
        </a>
        <nav id="primary-navigation" className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
            Hubungi saya <ArrowUpRight size={15} />
          </a>
        </nav>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="status-dot" /> TERBUKA UNTUK PELUANG & KOLABORASI
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
          >
            Hi, <span className="gradient-text">Daffa.</span>
          </motion.h1>
          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            Halo, saya <strong>Daffa Wahid Sya&apos;bani</strong>, mahasiswa
            Program Studi Informatika di UIN Sultan Maulana Hasanuddin Banten.
            Saya antusias mempelajari teknologi dan mengembangkan aplikasi web
            yang fungsional, mudah digunakan, serta bermanfaat. Saat ini saya
            terus mengasah kemampuan melalui perkuliahan, eksplorasi teknologi,
            dan proyek nyata.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <a className="button button-primary" href="#projects">Lihat proyek <ArrowUpRight size={17} /></a>
            <a className="button button-ghost" href="#contact">Hubungi saya <Mail size={16} /></a>
          </motion.div>
          <div className="hero-socials">
            <a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <span className="social-line" />
            <span className="small-muted">Informatika · Web Development</span>
          </div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <motion.div
            className="profile-card"
            whileHover={{ y: -5, rotateX: 2, rotateY: -2 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <div className="profile-top"><span className="live-pill">AVAILABLE</span></div>
            <Image
              className="avatar"
              src={`${publicBasePath}/daffa-profile.jpeg`}
              alt="Foto Daffa Wahid Sya'bani"
              width={112}
              height={112}
              sizes="(max-width: 600px) 96px, 112px"
            />
            <div className="profile-name">Daffa Wahid Sya&apos;bani</div>
            <div className="profile-role">Web Developer</div>
            <div className="profile-divider" />
            <div className="profile-meta"><span>BERDOMISILI DI</span><strong>Indonesia</strong></div>
            <div className="profile-meta"><span>FOKUS</span><strong>Pengembangan Web</strong></div>
            <div className="profile-foot"><span className="profile-foot-dot" /> OPEN TO COLLABORATE</div>
          </motion.div>
          <div className="floating-chip chip-top"><Code2 size={16} /> Clean code</div>
          <div className="floating-chip chip-bottom"><Sparkles size={16} /> Keep learning</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
      </section>

      <section className="intro-strip">
        <div className="section-wrap strip-inner">
          <span>DESIGN MINDED</span><i /> <span>DEVELOPMENT FOCUSED</span><i /> <span>ALWAYS LEARNING</span>
        </div>
      </section>

      <section className="content-section section-wrap" id="about">
        <div className="section-heading">
          <span className="section-index">01 / TENTANG SAYA</span>
          <h2>Mengenal saya<br /><span className="gradient-text">lebih dekat.</span></h2>
        </div>
        <div className="about-grid">
          <motion.div
            className="about-lead"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <div className="about-lead-header">
              <span className="about-lead-label">TENTANG SAYA</span>
              <span className="about-lead-icon"><Code2 size={17} /></span>
            </div>
            <div className="about-lead-profile">
              <Image
                className="about-lead-photo"
                src={`${publicBasePath}/daffa-profile.jpeg`}
                alt="Foto Daffa Wahid Sya'bani"
                width={112}
                height={112}
                sizes="88px"
              />
              <span className="about-identity">
                <strong>Daffa Wahid Sya&apos;bani</strong>
                <small>Mahasiswa Informatika</small>
                <small>UIN SMH Banten</small>
              </span>
            </div>
            <p className="large-copy">Saya senang mengubah ide menjadi <span className="gradient-text">aplikasi web yang bermanfaat.</span></p>
          </motion.div>
          <motion.div
            className="about-body"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.12 }}
          >
            <p>
              Saya menempuh Program Studi Informatika di UIN Sultan Maulana
              Hasanuddin Banten. Saya tertarik pada pengembangan web karena
              prosesnya memadukan logika, kreativitas, dan pengalaman pengguna.
            </p>
            <p>
              Saya pernah mengerjakan fitur mahasiswa dan dosen untuk sistem
              informasi akademik. Saya terus mengasah kemampuan dalam HTML, CSS,
              JavaScript, PHP/Laravel, MySQL, React, dan Next.js, sambil
              memperhatikan kebutuhan sistem serta kemudahan penggunaan.
            </p>
            <div className="about-facts">
              <div>
                <GraduationCap className="about-fact-icon" size={17} aria-hidden="true" />
                <span className="about-fact-label">PENDIDIKAN</span>
                <strong>Informatika</strong>
                <small>UIN SMH Banten</small>
              </div>
              <div>
                <Code2 className="about-fact-icon" size={17} aria-hidden="true" />
                <span className="about-fact-label">MINAT</span>
                <strong>Pengembangan web</strong>
                <small>Antarmuka &amp; aplikasi</small>
              </div>
              <div>
                <Layers className="about-fact-icon" size={17} aria-hidden="true" />
                <span className="about-fact-label">PENGALAMAN</span>
                <strong>Sistem akademik</strong>
                <small>Fitur mahasiswa &amp; dosen</small>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="content-section section-wrap" id="skills">
        <div className="section-heading heading-row">
          <div><span className="section-index">02 / KEAHLIAN</span><h2>Tools & <span className="gradient-text">teknologi.</span></h2></div>
          <p className="heading-note">Teknologi yang pernah saya gunakan dan terus saya pelajari.</p>
        </div>
        <div className="skills-grid">
          {skills.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <motion.a
                className="skill-card"
                key={skill.name}
                href={skill.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`Buka dokumentasi ${skill.name}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -5 }}
              >
                <div className="skill-icon"><Icon size={20} /></div>
                <div><h3>{skill.name}</h3><p>{skill.level}</p></div>
                <ArrowUpRight className="skill-arrow" size={17} />
              </motion.a>
            );
          })}
        </div>
      </section>

      <section className="content-section section-wrap" id="projects">
        <div className="section-heading">
          <span className="section-index">03 / KARYA TERPILIH</span>
          <h2>Karya yang <span className="gradient-text">pernah dibuat.</span></h2>
          <p className="projects-intro">Eksplorasi ide menjadi solusi digital yang fungsional.</p>
        </div>
        <div className="projects-list">
          {projects.map((project, i) => (
            <motion.article
              className={`project-card project-card-${i + 1}`}
              key={project.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
            >
              <Link
                className="project-card-link"
                href={`/projects/${project.slug}`}
                aria-label={`Lihat detail proyek ${project.name}`}
              >
                <div className="project-preview">
                  <Image
                    src={`${publicBasePath}${project.image}`}
                    alt={`Pratinjau visual ${project.name}`}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 60vw"
                    className="project-thumbnail"
                  />
                  <span className="project-image-cta">LIHAT DETAIL <ArrowUpRight size={14} /></span>
                </div>
                <div className="project-main">
                  <div className="project-kicker">{project.type} <span>·</span> {project.tag}</div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-contribution">
                    <span>KONTRIBUSI SAYA</span>
                    <p>{project.contribution}</p>
                  </div>
                  <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="content-section section-wrap" id="experience">
        <div className="section-heading experience-heading">
          <div><span className="section-index">04 / PERJALANAN</span><h2>Belajar, mencoba,<br /><span className="gradient-text">berkembang.</span></h2></div>
          <p>Setiap pengalaman menjadi langkah baru untuk bertumbuh.</p>
        </div>
        <div className="timeline">
          <motion.div
            className="timeline-item"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55 }}
          >
            <div className="timeline-date">PENDIDIKAN</div>
            <div className="timeline-marker"><GraduationCap size={18} /></div>
            <div className="timeline-content"><h3>Program Studi Informatika</h3><p>UIN Sultan Maulana Hasanuddin Banten</p><p className="timeline-detail">Fokus belajar teknologi dan pengembangan web.</p><span>Mahasiswa</span></div>
          </motion.div>
          <motion.div
            className="timeline-item"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, delay: 0.12 }}
          >
            <div className="timeline-date">PENGALAMAN</div>
            <div className="timeline-marker"><BriefcaseBusiness size={18} /></div>
            <div className="timeline-content"><h3>Pengembangan Sistem Informasi Akademik</h3><p>Mengerjakan fitur mahasiswa dan dosen pada sistem informasi akademik.</p><p className="timeline-detail">Fokus pada layanan akademik berbasis web.</p><span>Proyek Pengembangan Web</span></div>
          </motion.div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-wrap contact-inner">
          <div className="contact-copy">
            <span className="section-index">05 / KONTAK</span>
            <h2>Punya ide menarik?<br /><span className="gradient-text">Mari berdiskusi.</span></h2>
            <p>Saya terbuka untuk diskusi, kolaborasi, maupun kesempatan belajar dan berkembang bersama.</p>
          </div>
          <div className="contact-action">
            <span className="contact-label">KIRIM PESAN</span>
            <a className="contact-email" href="mailto:wahiddaffa332@gmail.com">
              <span>wahiddaffa332@gmail.com</span>
              <ArrowUpRight size={21} />
            </a>
            <span className="contact-social-label">TEMUKAN SAYA DI</span>
            <div className="contact-socials" aria-label="Media sosial dan kontak">
              <a href="https://github.com/" target="_blank" rel="noreferrer">
                <span className="contact-social-icon"><Github size={18} /></span>
                <span className="contact-social-copy"><strong>GitHub</strong><small>Proyek dan kode</small></span>
                <ArrowUpRight className="contact-social-arrow" size={16} />
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                <span className="contact-social-icon"><Linkedin size={18} /></span>
                <span className="contact-social-copy"><strong>LinkedIn</strong><small>Profil profesional</small></span>
                <ArrowUpRight className="contact-social-arrow" size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">D.</span><span>DAFFA<span className="muted">/DEV</span></span></a>
        <span>© {new Date().getFullYear()} Daffa Wahid. Dibuat dengan semangat belajar.</span>
        <a href="#home" className="back-top">KEMBALI KE ATAS ↑</a>
      </footer>
    </main>
  );
}
