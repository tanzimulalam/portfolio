import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { PageHead, Reveal, SectionHead } from "../components/Bits";
import {
  academicProfile,
  authorSelf,
  papers,
  service,
  publications,
  researchAreas,
} from "../../portfolio.js";

function formatYear(iso) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : String(d.getUTCFullYear());
}

export default function Research() {
  return (
    <Layout
      title="Research"
      description="Research agenda: agentic AI for autonomous UAVs, security of agentic systems, knowledge graphs for threat intelligence, and evaluation methods for autonomous systems."
    >
      <PageHead
        eyebrow={`Computational & Data Science · ${academicProfile.institutionShort}`}
        title="Research"
        lead={academicProfile.intro}
      />

      {/* ------------------------------------------------ thrusts */}
      <section className="sg-section" aria-labelledby="agenda">
        <div className="sg-wrap">
          <SectionHead
            index="01"
            id="agenda"
            title="Agenda"
            lead="Four threads, each stated as the question it is trying to answer."
          />

          <ul className="sg-thrusts">
            {researchAreas.map((area, i) => (
              <Reveal
                as="li"
                className="sg-thrust"
                key={area.id}
                id={area.id}
                delay={i * 70}
              >
                <div className="sg-thrust-top">
                  <span className="sg-thrust-num">{area.index}</span>
                  <span className="sg-thrust-status">{area.status}</span>
                </div>
                <h3 className="sg-h3">{area.title}</h3>
                <p className="sg-thrust-q">{area.question}</p>
                <p className="sg-thrust-body">{area.body}</p>
                <ul className="sg-chips">
                  {area.keywords.map((k) => (
                    <li className="sg-chip" key={k}>
                      {k}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------ approach */}
      <section
        className="sg-section sg-section--sunk"
        aria-labelledby="approach"
      >
        <div className="sg-wrap">
          <SectionHead index="02" id="approach" title="How I come at it" />

          <Reveal className="sg-prose">
            <p className="sg-prose-open">
              I am a doctoral student in Computational &amp; Data Science at{" "}
              <strong>{academicProfile.institution}</strong>, working on
              autonomous unmanned aerial vehicles that plan and revise their own
              missions rather than flying a fixed route.
            </p>
            <p>
              I bring an operational security background to it. A prompt
              injection is a delivery mechanism before it is a model failure,
              and tool misuse looks a lot like privilege escalation with better
              manners. Treating an agent as an attack surface, with adversaries
              and detection engineering, surfaces failure paths that a purely
              benchmark-driven view tends to miss. On a drone, those failure
              paths have physical consequences.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ interests */}
      <section className="sg-section sg-section--tight" aria-labelledby="areas">
        <div className="sg-wrap">
          <SectionHead index="03" id="areas" title="Areas of interest" />
          <Reveal as="ul" className="sg-interests">
            {academicProfile.researchInterests.map((x) => (
              <li className="sg-interest" key={x}>
                {x}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ publications */}
      <section className="sg-section" aria-labelledby="publications">
        <div className="sg-wrap">
          <SectionHead
            index="04"
            id="publications"
            title="Publications"
            lead="Preprints and peer-reviewed work."
          />

          <ul className="sg-papers">
            {papers.map((paper) => (
              <Reveal as="li" className="sg-paper" key={paper.id}>
                <p className="sg-paper-meta">
                  <span
                    className={`sg-paper-status${
                      paper.status === "Under review"
                        ? " sg-paper-status--wip"
                        : ""
                    }`}
                  >
                    {paper.status}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{paper.venue}</span>
                  {paper.category ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{paper.category}</span>
                    </>
                  ) : null}
                  {paper.venue.includes(formatYear(paper.date)) ? null : (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{formatYear(paper.date)}</span>
                    </>
                  )}
                </p>
                <h3 className="sg-paper-title">{paper.title}</h3>
                <p className="sg-paper-authors">
                  {paper.authors.map((name, i) => (
                    <React.Fragment key={name}>
                      {i > 0 ? ", " : ""}
                      {name === authorSelf ? (
                        <b className="sg-paper-me">{name}</b>
                      ) : (
                        name
                      )}
                    </React.Fragment>
                  ))}
                </p>
                <p className="sg-paper-summary">{paper.summary}</p>
                {paper.url ? (
                  <a
                    className="sg-arrow"
                    href={paper.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{paper.ref}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------ service */}
      <section
        className="sg-section sg-section--sunk sg-section--tight"
        aria-labelledby="service"
      >
        <div className="sg-wrap">
          <SectionHead
            index="05"
            id="service"
            title="Service"
            lead="Programme committees and review work."
          />

          <ul className="sg-service">
            {service.map((item) => (
              <li
                className="sg-service-item"
                key={`${item.venue}-${item.year}`}
              >
                <span className="sg-service-year">{item.year}</span>
                <span className="sg-service-body">
                  <b>{item.role}</b>
                  {" · "}
                  {item.venue}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------ projects */}
      <section className="sg-section" aria-labelledby="artifacts">
        <div className="sg-wrap">
          <SectionHead
            index="06"
            id="artifacts"
            title="Projects & artifacts"
            lead="Research prototypes and applied builds."
          />

          <ul className="sg-cases">
            {publications.data.map((p) => (
              <Reveal as="li" className="sg-case" key={p.id}>
                <div className="sg-case-head">
                  <span className="sg-case-year">
                    {formatYear(p.createdAt)}
                  </span>
                  <div>
                    <h3 className="sg-case-title">{p.name}</h3>
                    <p className="sg-case-role">{p.description}</p>
                  </div>
                  {p.url ? (
                    <a
                      className="sg-arrow"
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Open</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------ cta */}
      <section className="sg-section sg-cta" aria-labelledby="research-cta">
        <div className="sg-wrap sg-wrap--narrow">
          <Reveal>
            <h2 className="sg-h2" id="research-cta">
              Collaborations welcome
            </h2>
            <p className="sg-lead">
              If any of these threads overlap with yours, I'd like to hear about
              it, especially from people building or breaking agentic systems in
              production.
            </p>
            <div className="sg-cta-actions">
              <Link className="sg-btn sg-btn--primary" to="/contact">
                Start a conversation
              </Link>
              <Link className="sg-btn sg-btn--ghost" to="/work">
                See applied work
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
