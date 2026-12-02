
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import projects from "@/data/projects";

const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="project-detail-page">
      <div className="noise" aria-hidden="true" />
      <header className="project-detail-nav section-wrap">
        <Link className="brand" href="/#home" aria-label="Daffa, beranda">
          <span className="brand-mark">D.</span>
          <span>DAFFA<span className="muted">/DEV</span></span>
        </Link>
        <Link className="project-detail-back" href="/#projects">
          <ArrowLeft size={16} />
          Semua proyek
        </Link>
      </header>

      <article className="project-detail-content section-wrap">
        <header className="project-detail-heading">
          <div className="project-detail-meta">
            <span>{project.type}</span>
            <span className="detail-meta-dot" />
            <span>{project.tag}</span>
          </div>
          <span className="project-detail-number">PROYEK / {project.number}</span>
          <h1>{project.name}</h1>
          <p>{project.description}</p>
        </header>

        <div className="project-detail-cover">
          <Image
            src={`${publicBasePath}${project.image}`}
            alt={`Pratinjau visual ${project.name}`}
            fill
            priority
            sizes="(max-width: 700px) 100vw, 1120px"
            className="project-detail-image"
          />
          <span className="project-detail-cover-index">{project.number} — PRATINJAU PROYEK</span>
        </div>

        <div className="project-detail-body">
          <section className="project-detail-story">
            <div className="project-detail-contribution">
              <span className="project-detail-label">KONTRIBUSI SAYA</span>
              <p>{project.contribution}</p>
            </div>
            <span className="project-detail-label">RINGKASAN PROYEK</span>
            <h2>Detail pengerjaan</h2>
            {project.details.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          <aside className="project-detail-sidebar">
            <div>
              <span className="project-detail-label">TEKNOLOGI</span>
              <div className="project-detail-stack">
                {project.stack.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
            <Link className="project-detail-back-link" href="/#projects">
              <ArrowLeft size={16} />
              Kembali ke semua proyek
              <ArrowUpRight className="detail-link-arrow" size={16} />
            </Link>
          </aside>
        </div>
      </article>
    </main>
  );
}
