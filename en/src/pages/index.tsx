import React, { type ReactNode, useEffect, useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

const DOCS_HOME = '/docs/get-started/introduction';
const QUICKSTART = '/docs/get-started/open-healthcare-quickstart';

/* ------------------------------------------------------------------ */
/*  Small shared pieces                                                */
/* ------------------------------------------------------------------ */
function Arrow(): ReactNode {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function Check(): ReactNode {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

type StepLink = { label: string; to?: string; href?: string };

type Step = {
  id: string;
  n: string;
  title: string;
  summary: string;
  heading: string;
  lead: string;
  points: string[];
  links: StepLink[];
  visual: () => ReactNode;
};

/** The detail shown in the step panel: text and points on the left, media on the right. */
/* A "#" link that appears on hover, so every section can be linked to directly. */
function SectionLink({ id, title }: { id: string; title: string }): ReactNode {
  return <a className="hash-link" href={`#${id}`} aria-label={`Direct link to ${title}`} title={`Direct link to ${title}`}>&#8203;</a>;
}

function StepContent({ step }: { step: Step }): ReactNode {
  return (
    <div className={styles.stepContent}>
      <div className={styles.bladeText}>
        <p className={styles.eyebrow}>{step.n} · {step.title}</p>
        <Heading as="h3" className={styles.bladeTitle}>{step.heading}</Heading>
        <p className={styles.bladeLead}>{step.lead}</p>
        <ul className={styles.points}>
          {step.points.map((p) => (
            <li key={p}>
              <span className={styles.pointIcon}><Check /></span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
        {step.links.length > 0 && (
        <div className={styles.bladeLinks}>
          {step.links.map((l) => (
            <Link key={l.label} to={l.to} href={l.href} className={styles.textLink}>
              {l.label} <Arrow />
            </Link>
          ))}
        </div>
        )}
      </div>
      <div className={styles.bladeVisual}>{step.visual()}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */
function Hero(): ReactNode {
  const img = useBaseUrl('/assets/img/architecture/agentic-healthcare-fabric.svg');
  return (
    <header id="top" className={styles.hero}>
      <div className="container">
        <p className={styles.heroEyebrow}>Choreo Open Healthcare Accelerator</p>
        <Heading as="h1" className={styles.heroTitle}>
          Trusted AI governance for healthcare,
          <br />
          <span className={styles.heroAccent}>built on a solid interoperability foundation.</span>
        </Heading>
        <p className={styles.heroSubtitle}>
          Give every healthcare agent an identity, scoped access and end-to-end tracing,
          while making your systems interoperable across any healthcare standard.
        </p>
        <div className={styles.heroStage}>
          <figure className={`${styles.archFigure} ${styles.heroFigure}`}>
            <a href={img} target="_blank" rel="noopener noreferrer" title="Open the full-size diagram">
              <img src={img} alt="The Agentic Healthcare Fabric on Choreo: consumer apps and AI gateways in front of agent management, identity, governance, FHIR APIs and MCP, integrations and workflows over your systems of record" />
            </a>
          </figure>
        </div>
        <Link
          href="https://choreolabs.com/library/whitepapers/agentic-healthcare-enterprise-why-interoperability-was-just-beginning/"
          className={styles.heroLink}>
          Read the whitepaper <Arrow />
        </Link>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  Blade visuals: real Choreo Integrator screenshots and recordings     */
/* ------------------------------------------------------------------ */
function Media({ src, alt }: { src: string; alt: string }): ReactNode {
  const url = useBaseUrl(src);
  return (
    <figure className={styles.media}>
      <div className={styles.mediaFrame}>
        <a href={url} target="_blank" rel="noopener noreferrer" title="Open full size">
          <img src={url} alt={alt} loading="lazy" />
        </a>
      </div>
    </figure>
  );
}

function GatewayVisual(): ReactNode {
  const [showConfig, setShowConfig] = useState(false);
  const [paused, setPaused] = useState(false);
  const shot = useBaseUrl('/assets/img/home/ai-gateway-rate-limits.png');
  // Alternate between the gateway flow and its configuration in Agent Manager.
  // A click (or Enter/Space) flips it too, and restarts the timer.
  useEffect(() => {
    if (paused) return undefined;
    const id = window.setTimeout(() => setShowConfig((v) => !v), 5000);
    return () => window.clearTimeout(id);
  }, [paused, showConfig]);
  const flip = () => setShowConfig((v) => !v);
  return (
    <div
      className={styles.flip}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}>
      <div
        className={`${styles.flipCard} ${showConfig ? styles.flipped : ''}`}
        role="button"
        tabIndex={0}
        aria-label={showConfig ? 'Show the AI gateway flow' : 'Show the AI gateway configuration in Agent Manager'}
        onClick={flip}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            flip();
          }
        }}>
        <div className={styles.flipFace} aria-hidden={showConfig}>
          <GatewayFlow />
        </div>
        <div className={`${styles.flipFace} ${styles.flipBack}`} aria-hidden={!showConfig}>
          <figure className={styles.media}>
            <div className={styles.mediaFrame}>
              <img
                src={shot}
                alt="AI gateway rate limiting for the AnthropicHealthcare LLM provider in Agent Manager, with request count and token count quotas enabled"
                loading="lazy"
              />
            </div>
          </figure>
        </div>
      </div>
    </div>
  );
}

function GatewayFlow(): ReactNode {
  return (
    <figure className={styles.media}>
      <div className={styles.gw}>
        <div className={styles.gwSide}>
          <span className={styles.gwLabel}>From</span>
          <span className={styles.gwItem}>AI agents</span>
          <span className={styles.gwItem}>AI assistants</span>
        </div>
        <span className={styles.gwArrow} aria-hidden="true">→</span>
        <div className={styles.gwCore}>
          <span className={styles.gwCoreTitle}>AI gateway</span>
          <ul className={styles.gwPolicies}>
            <li>Authentication</li>
            <li>Rate limits</li>
            <li>Guardrails</li>
            <li>PHI controls</li>
          </ul>
        </div>
        <span className={styles.gwArrow} aria-hidden="true">→</span>
        <div className={styles.gwSide}>
          <span className={styles.gwLabel}>To</span>
          <span className={styles.gwItem}>LLMs</span>
          <span className={styles.gwItem}>MCP tools</span>
          <span className={styles.gwItem}>External APIs</span>
        </div>
      </div>
    </figure>
  );
}

function GovernVisual(): ReactNode {
  return (
    <div className={styles.stack}>
      <Media
        src="/assets/img/home/agent-manager.gif"
        alt="Agent Manager walkthrough: the registered prior authorization agents, a coverage criteria agent's traces with its agent, model and tool spans, an evaluation monitor scoring its runs, and the guardrail catalog on an AI gateway LLM provider with PII masking selected"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  How you start: step cards that load their detail in one panel  */
/* ------------------------------------------------------------------ */
const steps: Step[] = [
  {
    id: 'connect',
    n: '01',
    title: 'Connect',
    summary: 'EMRs, FHIR servers, HL7 feeds, DICOM imaging and claims systems.',
    heading: 'Connect any healthcare system',
    lead: 'Prebuilt connectors reach the systems where care data lives, whether they speak FHIR, HL7, DICOM or a proprietary API.',
    points: [
      'Prebuilt EMR connectors for Epic, Oracle Health (Cerner) and athenahealth, and generate a connector for any other EMR',
      'FHIR server connectors for any FHIR R4 repository or EHR API',
      'HL7 v2 over MLLP/TCP and file servers, and DICOM for imaging systems',
      'Databases, claims platforms and any REST endpoint',
    ],
    links: [
      { label: 'EMR connectivity', to: '/docs/emr-connectivity/guides/emr-systems-overview' },
      { label: 'FHIR connector', to: '/docs/fhir/guides/fhir-repository-connector' },
      { label: 'HL7 connector', to: '/docs/hl7/guides/connect-to-hl7-tcp-servers' },
      { label: 'DICOM', to: '/docs/dicom/guides/overview' },
    ],
    visual: () => (
      <Media
        src="/assets/img/home/emr-connect.gif"
        alt="Running the unified patient access integration, then sending a patient search that fans out to Epic and Cerner and returns the combined matches"
      />
    ),
  },
  {
    id: 'standardize',
    n: '02',
    title: 'Standardize',
    summary: 'Parse, validate and map every format to FHIR.',
    heading: 'Speak every healthcare standard',
    lead: 'Parse, validate and transform clinical data so every downstream app and agent works from the same FHIR model.',
    points: [
      'FHIR R4 parsing, serialization and profile validation',
      'HL7 v2 and C-CDA mapped to FHIR with prebuilt mappers, and DICOM parsing for imaging metadata',
      'Persist the standardized data in FHIR Server, the fastest open-source FHIR repository',
      'Terminology service for code systems such as SNOMED CT, LOINC and ICD-10-CM',
    ],
    links: [
      { label: 'FHIR', to: '/docs/fhir/guides/overview-of-fhir' },
      { label: 'HL7 v2', to: '/docs/hl7/guides/overview' },
      { label: 'C-CDA', to: '/docs/ccda/guides/overview' },
      { label: 'DICOM', to: '/docs/dicom/guides/overview' },
      { label: 'Prebuilt mappers', to: '/docs/data-transformation/guides/hl7v2-fhir' },
    ],
    visual: () => (
      <Media
        src="/assets/img/home/data-mapping.gif"
        alt="Mapping a lab result to a FHIR Observation with the visual data mapper"
      />
    ),
  },
  {
    id: 'expose',
    n: '03',
    title: 'Expose secure APIs',
    summary: 'FHIR APIs with SMART on FHIR, consent and audit.',
    heading: 'Expose secure FHIR APIs for apps, partners and patients',
    lead: 'Put FHIR APIs in front of existing systems and open them safely to apps, payers, partners and patients.',
    points: [
      'FHIR APIs with search, $everything, bulk $export and custom operations',
      'SMART on FHIR app launch and OAuth 2.0 scopes',
      'Consent management, auditing and a developer portal for third-party apps',
    ],
    links: [
      { label: 'Expose FHIR APIs', to: '/docs/fhir/guides/expose-fhir-apis' },
      { label: 'FHIR search', to: '/docs/fhir/search/overview' },
      { label: 'SMART on FHIR', to: '/docs/secure-health-apis/guides/smart-on-fhir-overview' },
    ],
    visual: () => (
      <Media
        src="/assets/img/home/secure-fhir-apis.svg"
        alt="Architecture: patient apps, clinician apps, payers and app developers call the Choreo API Platform, where the API gateway validates SMART on FHIR tokens and enforces consent, rate limits and audit logging, backed by identity and access, consent management, audit and analytics, and a developer portal. Authorized requests reach FHIR R4 APIs and FHIR facades built on the Choreo Integration Platform, which connect to EHRs, FHIR servers, claims, HL7 v2 feeds and databases."
      />
    ),
  },
  {
    id: 'mcp',
    n: '04',
    title: 'Expose MCPs',
    summary: 'Turn FHIR and other APIs into MCP tools for agents.',
    heading: 'Expose your healthcare APIs as MCP tools',
    lead: 'Give agents and AI assistants tools over the same governed APIs your apps use, instead of direct access to your data.',
    points: [
      'FHIR MCP Server turns any FHIR server or API into search, read, create, update and delete tools',
      'Expose any API with an OpenAPI definition, such as claims or scheduling, over MCP',
      'SMART on FHIR authorization, with only the tools each agent needs',
    ],
    links: [
      { label: 'FHIR MCP Server', to: '/docs/fhir/guides/fhir-mcp-server' },
      { label: 'Connect an MCP client', to: '/docs/fhir/guides/fhir-mcp-server#connect-an-mcp-client' },
    ],
    visual: () => (
      <Media
        src="/assets/img/home/fhir-mcp-epic.gif"
        alt="An AI assistant asks for a patient's recorded immunizations through the FHIR MCP Server, the patient signs in to Epic MyChart and approves access, and the assistant returns the immunization records"
      />
    ),
  },
  {
    id: 'gateway',
    n: '05',
    title: 'Configure AI gateway',
    summary: 'One control point for agent, model and tool traffic.',
    heading: 'Route every model and tool call through an AI gateway',
    lead: 'Agents reach models, MCP tools and external APIs through the gateway, so you apply security and usage policies in one place.',
    points: [
      'Gateways for agents, MCP servers and LLMs, plus egress to external APIs',
      'Authentication and rate limits for each agent',
      'Guardrails and PHI controls on prompts, responses and tool calls',
    ],
    links: [],
    visual: () => <GatewayVisual />,
  },
  {
    id: 'build-agents',
    n: '06',
    title: 'Build AI agents',
    summary: 'Agents and workflows that reason over FHIR data with governed tools.',
    heading: 'Build healthcare agents on interoperable data',
    lead: 'Design agents in Choreo Integrator with instructions, memory and tools, and make them durable for clinical and payer workflows that run for days.',
    points: [
      'Visual agent designer for prompts, memory and tools, with the code always in sync',
      'The MCP tools and APIs you exposed, reached through the AI gateway',
      'Durable agents that checkpoint each step, wait for people and resume on events such as a payer decision',
    ],
    links: [
      { label: 'Build healthcare agents', to: '/docs/ai-agents/build-a-healthcare-agent' },
      { label: 'Durable agents', to: '/docs/ai-agents/durable-agents' },
      { label: 'FHIR MCP Server', to: '/docs/fhir/guides/fhir-mcp-server' },
    ],
    visual: () => (
      <Media
        src="/assets/img/home/agent-dev.gif"
        alt="Building a prior authorization agent in WSO2 Integrator: the AI agent service, the agent node in the chat flow, its role and instructions, and the agent code with the model, FHIR MCP tools and a clinician review tool"
      />
    ),
  },
  {
    id: 'ai',
    n: '07',
    title: 'Run and govern agents',
    summary: 'Run, govern, observe and evaluate every agent.',
    heading: 'Run, govern, observe and evaluate every agent',
    lead: 'Manage every agent centrally, see exactly what it did, check that it keeps doing the right thing, and limit what it can touch.',
    points: [
      'Agent management to register, version and run agents across the enterprise',
      'Tracing for every reasoning step, model call and tool call, with latency and token use',
      'Evaluation monitors that score each run, so you know an agent keeps doing the right thing',
      'Agent identity and SMART on FHIR access control on every request',
    ],
    links: [
      { label: 'Agent tracing', to: '/docs/ai-agents/govern-agents#step-3-run-the-agent-and-view-its-traces' },
      { label: 'Agent identity', to: '/docs/ai-agents/govern-agents#agent-identity' },
      { label: 'Agent evaluation', to: '/docs/ai-agents/govern-agents#agent-evaluation' },
    ],
    visual: () => <GovernVisual />,
  },
];

function Overview(): ReactNode {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Step anchors (#connect, #standardize, ...) open the matching step, including
  // links within the page, which change the location without a hashchange event.
  const { hash } = useLocation();
  const openById = (id: string) => {
    const i = steps.findIndex((st) => st.id === id);
    if (i >= 0) {
      setActive(i);
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  useEffect(() => {
    if (hash) openById(hash.slice(1));
  }, [hash]);

  const select = (i: number, focus = false) => {
    setActive(i);
    window.history.replaceState(null, '', `#${steps[i].id}`);
    if (focus) tabRefs.current[i]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const last = steps.length - 1;
    const next = { ArrowRight: i === last ? 0 : i + 1, ArrowDown: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, ArrowUp: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (next !== undefined) {
      e.preventDefault();
      select(next, true);
    }
  };

  const step = steps[active];
  return (
    <section id="how" ref={sectionRef} className={styles.overview}>
      <div className="container">
        <div className={styles.overviewHead}>
          <p className={styles.eyebrow}>How you start</p>
          <Heading as="h2" className={styles.sectionTitle}>Interoperability first, then agents you can trust<SectionLink id="how" title="Interoperability first, then agents you can trust" /></Heading>
          <p className={styles.sectionLead}>
            An agent is only as safe as the data and the access it is given. Build a clean,
            standards-based data layer first, then put agents on top of it that work through
            the same governed APIs and controls as every other consumer.
          </p>
        </div>
        <div className={styles.flow} role="tablist" aria-label="How you start">
          {steps.map((st, i) => (
            <div key={st.id} className={styles.flowStep}>
              <button
                type="button"
                role="tab"
                id={`step-tab-${st.id}`}
                aria-selected={i === active}
                aria-controls="step-panel"
                tabIndex={i === active ? 0 : -1}
                ref={(el) => { tabRefs.current[i] = el; }}
                className={`${styles.flowLink} ${i === active ? styles.flowActive : ''}`}
                onClick={() => select(i)}
                onKeyDown={(e) => onKeyDown(e, i)}>
                <span className={styles.flowNum}>{st.n}</span>
                <span className={styles.flowTitle}>{st.title}</span>
                <span className={styles.flowText}>{st.summary}</span>
              </button>
            </div>
          ))}
        </div>
        <div
          id="step-panel"
          role="tabpanel"
          aria-labelledby={`step-tab-${step.id}`}
          className={styles.stepPanel}>
          <StepContent key={step.id} step={step} />
          <div className={styles.stepFooter}>
            <span className={styles.stepCount}>Step {active + 1} of {steps.length}</span>
            <button
              type="button"
              className={styles.stepNext}
              onClick={() => select((active + 1) % steps.length, true)}>
              {active === steps.length - 1 ? 'Start again' : 'Next'}:{' '}
              <strong>{steps[(active + 1) % steps.length].title}</strong> <Arrow />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Build an agent harness: agentic prior authorization as the example */
/* ------------------------------------------------------------------ */
const EPA_AGENTS = ['Policy extraction', 'Eligibility', 'Coverage criteria', 'Clinical evidence', 'Decision synthesis'];

function ReferenceAgent(): ReactNode {
  const video = useBaseUrl('/assets/video/epa-agent.mp4');
  const captions = useBaseUrl('/assets/video/epa-agent.en.vtt');
  const poster = useBaseUrl('/assets/img/home/epa-agent-poster.jpg');
  return (
    <section id="reference-agent" className={styles.ref}>
      <div className="container">
        <div className={styles.overviewHead}>
          <p className={styles.refEyebrow}>Build an agent harness</p>
          <Heading as="h2" className={styles.refTitle}>Agentic prior authorization, built on Choreo Platform<SectionLink id="reference-agent" title="Agentic prior authorization, built on Choreo Platform" /></Heading>
          <p className={styles.refLead}>
            Build an agent harness on the platform for any healthcare workflow. This one automates prior authorization:
            specialist agents read each request, check it against the payer&apos;s policy and draft a cited decision for
            the review team, alongside your existing utilization management stack.
          </p>
        </div>
        <div className={styles.refMain}>
          <div className={styles.refVideo}>
            <video controls preload="none" playsInline poster={poster} aria-label="Choreo Labs ePA Agent demo">
              <source src={video} type="video/mp4" />
              <track kind="captions" srcLang="en" label="English" src={captions} />
            </video>
          </div>
        </div>
        <div className={styles.refAgents}>
          <p className={styles.refLabel}>Specialist agents</p>
          <ol className={styles.refPipeline}>
            {EPA_AGENTS.map((a, i) => (
              <li key={a}>
                <span className={styles.refStepNum}>{i + 1}</span>
                {a}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Solutions by segment                                               */
/* ------------------------------------------------------------------ */
const GH_PREBUILT = 'https://github.com/wso2/open-healthcare-prebuilt-services';
const GH_OPENHIE = 'https://github.com/wso2/reference-implementation-openhie';

type Outcome = { title: string; text: string };

type Segment = {
  id: string;
  label: string;
  heading: string;
  lead: string;
  outcomes: Outcome[];
  startFrom: StepLink[];
};

const segments: Segment[] = [
  {
    id: 'payers',
    label: 'Payers',
    heading: 'Adopt AI while gaining regulatory compliance and interoperability',
    lead: 'Meet interoperability regulations for member data, and let governed agents speed up payer workflows, including prior authorization.',
    outcomes: [
      { title: 'CMS-0057-F APIs.', text: 'Patient Access, Provider Access and Payer-to-Payer, ready to deploy.' },
      { title: 'Agentic prior authorization.', text: 'A reference agent harness automates prior authorization alongside your existing UM stack, so reviewers open cases already analyzed.' },
      { title: 'Any payer workflow.', text: 'Build and govern any agentic payer workflow, such as claims, appeals or referrals, on the same platform.' },
      { title: 'Traceable automation.', text: 'Every agent has an identity, scoped access and a trace of every step.' },
    ],
    startFrom: [
      { label: 'CMS-0057-F reference implementation', href: 'https://github.com/wso2/reference-implementation-cms0057f' },
      { label: 'Durable prior authorization agent', to: '/docs/ai-agents/durable-agents' },
      { label: 'Govern AI agents', to: '/docs/ai-agents/govern-agents' },
    ],
  },
  {
    id: 'providers',
    label: 'Providers',
    heading: 'Unify clinical data and put governed AI to work for clinicians',
    lead: 'Bring your EMRs together in FHIR, and give clinicians agents that take on the paperwork.',
    outcomes: [
      { title: 'One patient record.', text: 'A FHIR view across Epic, Oracle Health (Cerner) and athenahealth.' },
      { title: 'Every format to FHIR.', text: 'HL7 v2, C-CDA and DICOM, plus ONC (g)(10) APIs.' },
      { title: 'Clinical AI workflows.', text: 'Agents for prior authorization submissions, appeals, referrals, and documentation and coding support.' },
      { title: 'Safe AI on patient data.', text: 'Access limited by SMART on FHIR scopes and consent.' },
    ],
    startFrom: [
      { label: 'EHR connectors', to: '/docs/emr-connectivity/guides/emr-systems-overview' },
      { label: 'Protocol support', to: '/docs/get-started/healthcare-protocols' },
      { label: 'Build healthcare agents', to: '/docs/ai-agents/build-a-healthcare-agent' },
    ],
  },
  {
    id: 'healthtech',
    label: 'Health tech',
    heading: 'Ship interoperable products and governed AI features faster',
    lead: 'Start from an open-source FHIR stack, plug into any EMR and add AI safely.',
    outcomes: [
      { title: 'Faster time to market.', text: 'An open-source FHIR server and terminology service.' },
      { title: 'Works with any EMR.', text: 'Prebuilt EMR connectors and SMART on FHIR app launch.' },
      { title: 'AI on clinical data.', text: 'FHIR MCP Server gives agents FHIR tools.' },
      { title: 'Trusted governance.', text: 'Agent identity, tracing and evaluation, within your API rules.' },
    ],
    startFrom: [
      { label: 'FHIR Server', href: 'https://wso2.github.io/fhir-server/docs/' },
      { label: 'FHIR MCP Server', to: '/docs/fhir/guides/fhir-mcp-server' },
      { label: 'Build healthcare agents', to: '/docs/ai-agents/build-a-healthcare-agent' },
    ],
  },
  {
    id: 'government',
    label: 'Government',
    heading: 'Build health information exchanges that are ready for AI',
    lead: 'Link hospitals, clinics, labs and registries through one interoperability layer.',
    outcomes: [
      { title: 'Network-wide exchange.', text: 'OpenHIE layer for FHIR, HL7 v2, C-CDA and DICOM.' },
      { title: 'Trusted patient identity.', text: 'A client registry (MPI) matches patients across facilities.' },
      { title: 'Shared records.', text: 'Shared health records, terminology and encounter notifications.' },
      { title: 'AI under strict controls.', text: 'Consent, agent identity and tracing on every action.' },
    ],
    startFrom: [
      { label: 'OpenHIE reference implementation', href: GH_OPENHIE },
      { label: 'Client registry (MPI)', href: `${GH_OPENHIE}/tree/main/cr` },
      { label: 'FHIR Subscriptions broker', href: 'https://github.com/wso2/reference-implementation-fhirsubscriptions-broker' },
      { label: 'Govern AI agents', to: '/docs/ai-agents/govern-agents' },
    ],
  },
];

function Segments(): ReactNode {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const select = (i: number, focus = false) => {
    setActive(i);
    if (focus) tabRefs.current[i]?.focus();
  };
  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const last = segments.length - 1;
    const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (next !== undefined) {
      e.preventDefault();
      select(next, true);
    }
  };
  const seg = segments[active];
  return (
    <section id="solutions" className={styles.segments}>
      <div className="container">
        <div className={styles.overviewHead}>
          <p className={styles.eyebrow}>Solutions</p>
          <Heading as="h2" className={styles.sectionTitle}>Built for your organization<SectionLink id="solutions" title="Built for your organization" /></Heading>
          <p className={styles.sectionLead}>
            Interoperability for your data, and trusted AI governance for your agents.
          </p>
        </div>
        <div className={styles.segTabs} role="tablist" aria-label="Solutions by segment">
          {segments.map((sg, i) => (
            <button
              key={sg.id}
              type="button"
              role="tab"
              id={`seg-tab-${sg.id}`}
              aria-selected={i === active}
              aria-controls="seg-panel"
              tabIndex={i === active ? 0 : -1}
              ref={(el) => { tabRefs.current[i] = el; }}
              className={`${styles.segTab} ${i === active ? styles.segTabActive : ''}`}
              onClick={() => select(i)}
              onKeyDown={(e) => onKeyDown(e, i)}>
              {sg.label}
            </button>
          ))}
        </div>
        <div id="seg-panel" role="tabpanel" aria-labelledby={`seg-tab-${seg.id}`} className={styles.segPanel}>
          <div key={seg.id} className={styles.segContent}>
            <div>
              <Heading as="h3" className={styles.segHeading}>{seg.heading}</Heading>
              <p className={styles.bladeLead}>{seg.lead}</p>
              <ul className={styles.points}>
                {seg.outcomes.map((o) => (
                  <li key={o.title}>
                    <span className={styles.pointIcon}><Check /></span>
                    <span><strong>{o.title}</strong> {o.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.segStart}>
              <p className={styles.segStartLabel}>Start from</p>
              {seg.startFrom.map((l) => (
                <Link key={l.label} to={l.to} href={l.href} className={styles.segStartLink}>
                  <span>{l.label}</span>
                  <Arrow />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Open-source building blocks                                        */
/* ------------------------------------------------------------------ */
type Offering = {
  name: string;
  tag: string;
  text: string;
  facts: string[];
  links: StepLink[];
};

const offerings: Offering[] = [
  {
    name: 'FHIR Server',
    tag: 'FHIR repository',
    text: 'A fast, lightweight FHIR R4 server written in Go and backed by PostgreSQL.',
    facts: ['Fastest open-source FHIR server in a third-party benchmark', 'Full REST API, search, validation and IGs', 'Under 25 MB, starts in under a second'],
    links: [
      { label: 'Docs', href: 'https://wso2.github.io/fhir-server/docs/' },
      { label: 'GitHub', href: 'https://github.com/wso2/fhir-server' },
    ],
  },
  {
    name: 'FHIR MCP Server',
    tag: 'AI access',
    text: 'Exposes any FHIR server or API as MCP tools for AI assistants and agents.',
    facts: ['search, read, create, update and delete tools', 'SMART on FHIR authorization', 'Works with Claude Desktop, VS Code and agents'],
    links: [
      { label: 'Docs', to: '/docs/fhir/guides/fhir-mcp-server' },
      { label: 'GitHub', href: 'https://github.com/wso2/fhir-mcp-server' },
    ],
  },
  {
    name: 'FHIR Terminology Service',
    tag: 'Terminology',
    text: 'A FHIR R4 terminology service for CodeSystems, ValueSets and ConceptMaps.',
    facts: ['$expand, $validate-code, $lookup, $subsumes and $translate', 'Loads SNOMED CT, LOINC, ICD-10-CM and FHIR code systems', 'Plugs into the FHIR Server'],
    links: [
      { label: 'Docs', to: '/docs/fhir/terminology/overview' },
      { label: 'GitHub', href: `${GH_PREBUILT}/tree/main/terminology/terminology-service` },
    ],
  },
  {
    name: 'Prebuilt services',
    tag: 'Ready to deploy',
    text: 'Ready-made healthcare services you can deploy as they are or extend.',
    facts: ['HL7 v2 to FHIR and C-CDA to FHIR', 'Epic and Oracle Health (Cerner) FHIR API services', 'SMART configuration, metadata, audit, authorization, FHIRPath and validation'],
    links: [
      { label: 'Docs', to: '/docs/prebuilt-services/overview' },
      { label: 'GitHub', href: GH_PREBUILT },
    ],
  },
];

function OpenSource(): ReactNode {
  return (
    <section id="open-source" className={styles.oss}>
      <div className="container">
        <div className={styles.overviewHead}>
          <p className={styles.eyebrow}>Open source foundation</p>
          <Heading as="h2" className={styles.sectionTitle}>Open-source building blocks, ready to run<SectionLink id="open-source" title="Open-source building blocks, ready to run" /></Heading>
          <p className={styles.sectionLead}>
            Apache 2.0 licensed components you can run today and own outright: a FHIR Server, a FHIR MCP Server,
            a FHIR Terminology Server and a catalog of prebuilt services.
          </p>
        </div>
        <div className={styles.ossGrid}>
          {offerings.map((o) => (
            <article key={o.name} className={styles.ossCard}>
              <p className={styles.ossTag}>{o.tag}</p>
              <Heading as="h3" className={styles.ossName}>{o.name}</Heading>
              <p className={styles.ossText}>{o.text}</p>
              <ul className={styles.ossFacts}>
                {o.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className={styles.ossLinks}>
                {o.links.map((l) => (
                  <Link key={l.label} to={l.to} href={l.href} className={styles.textLink}>
                    {l.label} <Arrow />
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Health information exchange (OpenHIE)                              */
/* ------------------------------------------------------------------ */
type HieCard = {
  name: string;
  text: string;
  facts: string[];
  links: StepLink[];
};

const hieCards: Record<string, HieCard> = {
  pos: {
    name: 'Point-of-service systems',
    text: 'The EMRs, labs, pharmacies and apps that create care data connect to the exchange in the standard they already use.',
    facts: [
      'Send FHIR, HL7 v2, C-CDA or DICOM to the exchange',
      'HL7 v2 over MLLP/TCP, everything else over HTTP',
      'Patients are matched across systems through the client registry',
    ],
    links: [],
  },
  iol: {
    name: 'Interoperability layer',
    text: 'The central message router of the exchange. It receives FHIR and HL7 v2 messages, routes them to the right services and publishes audit events.',
    facts: [
      'HTTP and MLLP/TCP listeners for FHIR and HL7 v2 clients',
      'HL7 v2 ↔ FHIR transformation with the Ballerina health libraries',
      'WebSub event hub, audit service and OpenSearch dashboards',
    ],
    links: [
      { label: 'Reference implementation', href: `${GH_OPENHIE}/tree/main/iol` },
    ],
  },
  mpi: {
    name: 'Client registry (MPI)',
    text: 'A standards-based master patient index that keeps one trusted identity for each patient across the exchange.',
    facts: [
      'IHE PDQm and PIXm: demographics query (ITI-78), identity feed (ITI-104) and match (ITI-119)',
      'Blocking-based matching and incremental deduplication, with match rejection',
      'A management UI, FHIR AuditEvent logging (IHE ATNA) and any OIDC identity provider',
    ],
    links: [{ label: 'Client registry', href: `${GH_OPENHIE}/tree/main/cr` }],
  },
  shr: {
    name: 'FHIR Server',
    text: 'Holds the shared record for the exchange: a fast, lightweight FHIR R4 server written in Go and backed by PostgreSQL.',
    facts: ['Fastest open-source FHIR server in a third-party benchmark', 'Full REST API, search, validation and IGs', 'Under 25 MB, starts in under a second'],
    links: [{ label: 'FHIR Server', href: 'https://wso2.github.io/fhir-server/docs/' }],
  },
  term: {
    name: 'FHIR Terminology Service',
    text: 'A FHIR R4 terminology service for the CodeSystems, ValueSets and ConceptMaps the exchange shares.',
    facts: ['$expand, $validate-code, $lookup, $subsumes and $translate', 'Loads SNOMED CT, LOINC, ICD-10-CM and FHIR code systems', 'Plugs into the FHIR Server'],
    links: [{ label: 'Terminology Server', to: '/docs/fhir/terminology/overview' }],
  },
  audit: {
    name: 'Audit service',
    text: 'Records exchange transactions as FHIR AuditEvents, so you can show who accessed which record and when.',
    facts: [
      'A FHIR AuditEvent for each API call',
      'Keeps failed events and retries them, so none are lost',
      'Ship the audit log to OpenSearch or your SIEM',
    ],
    links: [{ label: 'Audit service', to: '/docs/prebuilt-services/security-and-audit-services#audit-service' }],
  },
  registries: {
    name: 'Facility and health worker registries',
    text: 'Keep the facility and health worker registries you already run. The interoperability layer routes to them like any other service in the exchange.',
    facts: [
      'Connect over FHIR or any REST API',
      'Map custom formats with visual or AI-assisted data mapping',
      'Covered by the same routing, audit and security',
    ],
    links: [],
  },
};

/** Clickable regions on hie-architecture.svg, in its viewBox coordinates. */
const HIE_W = 1500;
const HIE_H = 730;
const hieHotspots: { card: string; label: string; x: number; y: number; w: number; h: number }[] = [
  { card: 'pos', label: 'Point of service', x: 160, y: 60, w: 290, h: 630 },
  { card: 'iol', label: 'Interoperability layer', x: 560, y: 60, w: 520, h: 630 },
  { card: 'mpi', label: 'Client registry (MPI)', x: 1208, y: 144, w: 234, h: 98 },
  { card: 'shr', label: 'Shared health record', x: 1208, y: 252, w: 234, h: 98 },
  { card: 'term', label: 'Terminology service', x: 1208, y: 360, w: 234, h: 98 },
  { card: 'audit', label: 'Audit (IHE ATNA)', x: 1208, y: 468, w: 234, h: 98 },
  { card: 'registries', label: 'Facility and health worker registries', x: 1208, y: 576, w: 234, h: 98 },
];

/** The hotspot shown first, and the order of the one-time tour. */
const HIE_DEFAULT = 1;
const HIE_TOUR = [0, 1, 2, 3, 4, 5, 6, 1];
const HIE_TOUR_STEP_MS = 1600;

function Hie(): ReactNode {
  const img = useBaseUrl('/assets/img/architecture/hie-architecture.svg');
  const [active, setActive] = useState(HIE_DEFAULT);
  const [touring, setTouring] = useState(false);
  const [notchY, setNotchY] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const layoutRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const spotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const timers = useRef<number[]>([]);
  const toured = useRef(false);

  const pct = (v: number, total: number) => `${(v / total) * 100}%`;

  const stopTour = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setTouring(false);
  };

  const select = (i: number) => {
    stopTour();
    toured.current = true;
    setActive(i);
  };

  // Play the tour once, the first time the diagram scrolls into view.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || toured.current) return;
        toured.current = true;
        io.disconnect();
        setTouring(true);
        HIE_TOUR.forEach((i, n) => {
          timers.current.push(window.setTimeout(() => {
            setActive(i);
            if (n === HIE_TOUR.length - 1) setTouring(false);
          }, 600 + n * HIE_TOUR_STEP_MS));
        });
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  // Point the card's notch at the selected component.
  useEffect(() => {
    const place = () => {
      const s = spotRefs.current[active];
      const k = cardRef.current;
      if (!s || !k || window.innerWidth <= 1200) {
        setNotchY(null);
        return;
      }
      const sr = s.getBoundingClientRect();
      const kr = k.getBoundingClientRect();
      const y = sr.top + sr.height / 2 - kr.top;
      setNotchY(Math.max(28, Math.min(kr.height - 28, y)));
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active]);

  return (
    <section id="hie" ref={sectionRef} className={styles.hie}>
      <div className="container">
        <div className={styles.overviewHead}>
          <p className={styles.eyebrow}>Health information exchange</p>
          <Heading as="h2" className={styles.sectionTitle}>Build a health information exchange on open standards<SectionLink id="hie" title="Build a health information exchange on open standards" /></Heading>
          <p className={styles.sectionLead}>
            The OpenHIE reference implementation puts an interoperability layer between the systems that create
            care data and the shared registries and records the whole exchange relies on.
          </p>
        </div>
        <div ref={layoutRef} className={styles.hieLayout}>
          <figure className={`${styles.archFigure} ${styles.hieFigure}`}>
            <div className={styles.hieScroll}>
            <div className={styles.hieMap}>
              <img
                src={img}
                alt="Health information exchange on open standards: patients, clinicians and health authorities use point-of-service systems that connect to the interoperability layer (ingress, routing, HL7 v2 and C-CDA to FHIR, publish and subscribe, audit events), which connects to the client registry, shared health record, terminology service, audit service and your own facility and health worker registries"
                loading="lazy"
              />
              {hieHotspots.map((h, i) => (
                <button
                  key={h.label}
                  ref={(el) => { spotRefs.current[i] = el; }}
                  type="button"
                  className={`${styles.hieHotspot} ${i === active ? styles.hieHotspotActive : ''}`}
                  style={{ left: pct(h.x, HIE_W), top: pct(h.y, HIE_H), width: pct(h.w, HIE_W), height: pct(h.h, HIE_H) }}
                  aria-label={`Show details: ${h.label}`}
                  aria-pressed={i === active}
                  aria-controls="hie-detail"
                  onClick={() => select(i)}
                />
              ))}
            </div>
            </div>
            <figcaption className={styles.hieHint}>
              {touring ? 'Touring the components…' : 'Select a component in the diagram to see its details.'}
            </figcaption>
          </figure>
          <div
            id="hie-detail"
            ref={cardRef}
            className={`${styles.hieCard} ${styles.hieDetail} ${notchY !== null ? styles.hieDetailNotch : ''}`}
            style={notchY !== null ? ({ '--notch-y': `${notchY}px` } as React.CSSProperties) : undefined}
            aria-live="polite">
            {hieHotspots.map((h, i) => {
              const c = hieCards[h.card];
              const on = i === active;
              return (
                <div
                  key={h.label}
                  className={`${styles.hieDetailBody} ${on ? styles.hieDetailOn : styles.hieDetailOff}`}
                  aria-hidden={!on}>
                  <Heading as="h3" className={styles.ossName}>{c.name}</Heading>
                  <p className={styles.ossText}>{c.text}</p>
                  <ul className={styles.ossFacts}>
                    {c.facts.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  {c.links.length > 0 && (
                  <div className={styles.ossLinks}>
                    {c.links.map((l) => (
                      <Link key={l.label} to={l.to} href={l.href} className={styles.textLink} tabIndex={on ? undefined : -1}>
                        {l.label} <Arrow />
                      </Link>
                    ))}
                  </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Architecture, deployment and closing call to action                */
/* ------------------------------------------------------------------ */
function Architecture(): ReactNode {
  const img = useBaseUrl('/assets/img/architecture/healthcare-reference-architecture.svg');
  return (
    <section id="architecture" className={styles.architecture}>
      <div className="container">
        <div className={styles.overviewHead}>
          <p className={styles.eyebrow}>Interoperability architecture</p>
          <Heading as="h2" className={styles.sectionTitle}>The interoperability layer underneath<SectionLink id="architecture" title="The interoperability layer underneath" /></Heading>
          <p className={styles.sectionLead}>
            Consumers, a core healthcare platform and your systems of record, connected
            through one secure, standards-based layer.
          </p>
        </div>
        <figure className={styles.archFigure}>
          <img src={img} alt="Healthcare interoperability reference architecture on Choreo: consumer apps, AI agents, MCPs and APIs over identity and access management, with AI and development tools" loading="lazy" />
        </figure>
        <div className={styles.center}>
          <Link to="/docs/architecture/overview" className={styles.textLink}>
            Explore the architecture <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

const facts = [
  { title: 'Open source', text: 'Built on open-source Choreo Labs and Ballerina foundations, with no lock-in.' },
  { title: 'Deploy anywhere', text: 'On premises, any cloud, hybrid, VMs or containers.' },
  { title: 'Built for regulated data', text: 'Security, consent and auditing designed in from the start.' },
];

function Facts(): ReactNode {
  return (
    <section id="highlights" className={styles.facts}>
      <div className={`container ${styles.factsGrid}`}>
        {facts.map((f) => (
          <div key={f.title}>
            <Heading as="h3" className={styles.factTitle}>{f.title}</Heading>
            <p className={styles.factText}>{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FinalCta(): ReactNode {
  return (
    <section id="get-started" className={styles.cta}>
      <div className="container">
        <Heading as="h2" className={styles.ctaTitle}>Start building<SectionLink id="get-started" title="Start building" /></Heading>
        <p className={styles.ctaText}>
          Guides, samples and API references for every capability on this page.
        </p>
        <div className={styles.heroButtons}>
          <Link className={styles.btnPrimary} to={DOCS_HOME}>
            Read the documentation <Arrow />
          </Link>
          <Link className={styles.btnGhost} to={QUICKSTART}>
            Quick start
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Home page                                                          */
/* ------------------------------------------------------------------ */
export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();

  // Section links (#architecture, #hie, ...) opened from elsewhere: the browser tries to
  // jump before the page has rendered, so scroll once it has. Step anchors are handled
  // by the overview, which also opens the matching step.
  const { hash } = useLocation();
  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1));
    if (!id || steps.some((st) => st.id === id)) return undefined;
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }), 60);
    return () => window.clearTimeout(t);
  }, [hash]);

  return (
    <Layout title="Trusted AI governance for healthcare" description={siteConfig.tagline}>
      {/* Marks the page so docs-only navbar items can be hidden here (see custom.css). */}
      <Head>
        <html className="homepage" />
      </Head>
      <Hero />
      <main>
        <Overview />
        <Architecture />
        <OpenSource />
        <ReferenceAgent />
        <Hie />
        <Segments />
        <Facts />
        <FinalCta />
      </main>
    </Layout>
  );
}
