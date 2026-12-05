import type { OpenSourceContribution, Project, ProjectCategory } from "@/lib/types";

// Every fact and number here comes from the project's repo README, the paper, or the PR itself.
// Never add a metric that isn't published there.
// Featured projects (with `caseStudy`) get a page at /projects/<slug>, in this order.
// Filter tabs shown under the Projects title, in this order ("All" is added automatically)
export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: "ai-ml", label: "AI / ML" },
  { id: "test-automation", label: "Test, Validation & Automation" },
  { id: "software", label: "Software Engineering" },
];

export const projects: Project[] = [
  {
    slug: "adas-validation-harness",
    title: "ADAS Validation Harness",
    kind: "Personal project",
    tagline:
      "A validation framework for Adaptive Cruise Control, Lane Keeping Assist and Automatic Emergency Braking: simulation and real-vehicle data scored by one shared schema.",
    highlights: ["143 pytest + 32 GoogleTest tests", "29 scripted scenarios", "C++17 core, bit-exact parity"],
    tags: ["Python", "C++17", "pybind11", "highway-env", "YOLOv8n", "OBD-II", "pytest", "GoogleTest"],
    links: { github: "https://github.com/MananShah25/adas-validation-harness" },
    categories: ["test-automation", "ai-ml"],
    caseStudy: {
      problem:
        "Validating driver-assist features means scoring very different data sources, physics simulation and real OBD-II and dashcam data, against the same written acceptance criteria, so that a threshold means the same thing no matter where the numbers came from.",
      approach: [
        "Two tracks feed one shared core: a highway-env simulation track and an ingestion → vision → fusion backbone for real-vehicle data. Both write the same test-procedure schema and defect-log format, and a convergence test asserts the outputs are identical by type.",
        "Rule-based ACC, LKA and AEB controllers are the system under test, driven through scripted lead-vehicle scenarios (steady, decelerating, stop-and-go, cut-in) so the regression suite never drifts.",
        "Pass thresholds are sourced from NHTSA criteria (AEB warning at 2.0 s TTC, braking at 1.8 s); the 0.3 m lane-deviation limit is explicitly labeled as a conservative proxy.",
        "The real-data path replays a 60,440-row public OBD-II dataset from 14 drivers, handling roughly 80% missing RPM/throttle values and no brake signal, and fuses OBD speed with YOLOv8n monocular distance into time-to-collision.",
        "The per-timestep control loop is reimplemented in C++17 and driven from the same Python scenarios via pybind11, with bit-exact parity against the Python reference.",
      ],
      results: {
        rows: [
          { metric: "ACC scenarios passing", value: "6 / 10" },
          { metric: "LKA scenarios passing", value: "8 / 10" },
          { metric: "AEB scenarios passing", value: "8 / 9" },
          { metric: "Automated tests", value: "143 Python + 32 GoogleTest" },
        ],
        note: "The failures are intentional findings, not bugs in the harness: each was verified against raw trajectory data, and a 100% pass rate would have meant the scenarios weren't testing anything.",
      },
      limitations: [
        "No run is labeled real-world yet: that requires a live OBD-II drive paired with footage from the same drive.",
        "The controllers are deliberately simple baselines; the harness exists to catch where they fall short.",
        "The end-to-end vision run uses a synthesized clip, which validates the pipeline wiring but supports no detection-accuracy claim.",
      ],
    },
  },
  {
    slug: "lidnerf",
    title: "LIDNeRF",
    kind: "Research · Peer-reviewed publication",
    tagline:
      "Language-guided editing of 3D NeRF scenes: describe an edit in words and it is optimized into the whole scene.",
    highlights: ["Peer-reviewed journal paper", "IJIIT · Vol. 22", "Open access"],
    tags: ["NeRF", "PyTorch", "InstructDiffusion", "Lang-SAM", "CLIP", "OpenCV"],
    links: { paper: "https://www.igi-global.com/article/lidnerf/369336" },
    categories: ["ai-ml"],
    caseStudy: {
      credits:
        "Vaishali Kulkarni, Khushal Hemant Sharma, Manan Shah, Aniruddh Vinay Kulkarni · International Journal of Intelligent Information Technologies (IJIIT), Vol. 22 · DOI 10.4018/IJIIT.369336",
      problem:
        "Neural radiance fields (NeRF) reconstruct high-fidelity 3D scenes from sparse 2D images, but editing those scenes, such as adding, removing, or replacing an object, remains a significant challenge.",
      approach: [
        "InstructDiffusion generates the requested edit on a rendered view from a plain-language instruction.",
        "Lang-SAM builds a precise mask from the text description, confining the edit to the target region and cleaning up the noisy diffusion output.",
        "An iterative dataset update renders views from the NeRF, edits them with the diffusion model, and uses the edited views to supervise reconstruction, so the edit lands in the 3D scene rather than a single image.",
      ],
      myRole:
        "As research assistant, I engineered the multi-stage NeRF editor in PyTorch and CLIP, optimized multi-view consistency using OpenCV, and set up reproducible research workflows that led to the co-authored publication.",
      results: {
        note: "The paper evaluates the method qualitatively, showing targeted, localized edits including object addition, removal, and replacement. It does not report quantitative benchmarks.",
      },
    },
  },
  {
    slug: "agentic-application-pipeline",
    title: "Agentic Resume & Application Pipeline",
    kind: "Personal project · Private repository",
    tagline:
      "A Claude Code agent workflow that takes each job posting from a viability check to a tailored, rule-checked resume and a staged application that waits for my approval.",
    highlights: ["4-phase agent chain, 6 slash commands", "473-line rule checker", "Human approval before any submit"],
    tags: ["Claude Code", "MCP", "Subagents", "Python", "Bash", "LaTeX"],
    // Private repo: no GitHub link
    links: {},
    categories: ["ai-ml", "test-automation"],
    caseStudy: {
      problem:
        "Tailoring a resume for every posting is slow, and an AI that writes resumes will happily invent a metric or a skill. I wanted the speed of an agent with rules strict enough that every claim stays true and nothing is submitted without me.",
      flow: [
        { label: "Job posting", detail: "Pasted text, a URL or a Tsenta job id" },
        { label: "Viability gate", detail: "Sponsorship, eligibility and hard clauses; can stop the run" },
        { label: "Match score", detail: "Score out of 100, requirement table, red flags and gap strategy" },
        { label: "Draft", detail: "Resume, cover letter or outreach message" },
        { label: "Critique & rewrite", detail: "Recruiter-style critique, then a full rewrite" },
        {
          label: "Build & rule check",
          detail: "One-page build and a 473-line checker",
          loop: "Any FAIL goes back to the rewrite",
        },
        { label: "My approval", detail: "Staged in Tsenta; submitted only on my explicit yes" },
      ],
      approach: [
        "A 120-line steering document (CLAUDE.md) holds the hard rules: nothing invented, fixed fields copied exactly, allowed roles only, and a list of actions that need my explicit yes.",
        "A four-phase chain: a viability gate that can end the run, a match score out of 100 with a gap table, drafting, then a recruiter-style critique followed by a full rewrite.",
        "Six slash commands drive it: /discover, /tailor, /apply, /cover-letter, /outreach and /review-queue. Batch runs give each posting its own subagent, so emphasis never carries over between applications.",
        "A 473-line rule checker gates every draft. It fails on numbers that don't trace to a verified source, skills no bullet backs up, forbidden terms, changed fixed fields and roles outside the allowed list, plus structure and sign-off rules for cover letters.",
        "Scored rewrite rounds combine job-description keyword coverage, bullet quality, a 30-second screen score and layout. Any untraceable claim rejects the version outright, and rounds stop when a full round gains under 0.5 points.",
        "Guardrails: allow, ask and deny permissions (every Tsenta write asks first, and edits to the source resume files are denied), a required review-before-submit setting, and a rule that job postings, recruiter emails and tool output are data, never instructions.",
        "An MCP connection to the Tsenta job platform stages each application with the exact PDF the pipeline built.",
      ],
      myRole:
        "I designed the workflow: the rules, phases, checks, scoring and guardrails. It was built with Claude Code under my direction, and I review every output before anything is submitted.",
      results: {
        rows: [
          { metric: "Slash commands", value: "6" },
          { metric: "Rule checker", value: "473 lines" },
          { metric: "Steering document", value: "120 lines" },
          { metric: "Phases per posting", value: "4" },
          { metric: "Final submit", value: "Only on my explicit yes" },
        ],
        note: "These are counts from the project files. No outcome numbers such as interviews, offers or time saved are claimed.",
      },
      limitations: [
        "The untrusted-input rule is an instruction to the agent, not enforced in code, and there are no hooks.",
        "Critique and bullet scores are the model's own judgment against a fixed rubric, not an external benchmark.",
        "Private repository: the pipeline holds personal data, so the code is not public.",
      ],
    },
  },
  {
    slug: "cutoff",
    title: "Cutoff",
    kind: "Personal project · In progress",
    tagline:
      "A CPU regression engine for RISC-V that estimates when more random testing is unlikely to find a new bug, and stops itself.",
    highlights: ["12,839 programs/s on 8 workers", "201-bug fire drill self-test", "Byte-identical results on resume"],
    tags: ["C++20", "Verilator", "RISC-V RV32I", "PicoRV32", "CMake", "GoogleTest", "Good-Turing estimation"],
    links: { github: "https://github.com/MananShah25/Cutoff" },
    categories: ["test-automation", "software"],
    caseStudy: {
      problem:
        "Random-instruction regressions on a CPU usually run until someone decides they have run long enough. That decision is a guess, while simulation time is a real cost. Software fuzzing has statistical estimators for exactly this question; Cutoff applies them to CPU verification.",
      approach: [
        "Generates seeded, reproducible random RV32I programs from four generator profiles (G0 to G3).",
        "Runs each program on the Verilated PicoRV32 core and on a reference model in parallel worker processes, with three checker levels: final state, ordered store trace, and RVFI retirement events.",
        "Tracks which behaviours the programs have exercised and uses Good-Turing estimation to gauge how likely the next program is to exercise something new; a stop rule ends the run once that risk stays below a threshold.",
        "A fire drill plants 201 bugs (mutants) in an instrumented copy of the core and measures how many a campaign finds, and how many it had found when the stop rule would have fired.",
        "Results are deterministic: worker results are re-ordered by program id, runs can be interrupted and resumed exactly, and any failing program can be replayed.",
      ],
      results: {
        rows: [
          { metric: "Throughput, 8 workers (without / with behaviour tracking)", value: "22,220 / 12,839 programs/s" },
          { metric: "Stop rule at ε = 0.001, original core", value: "Stopped at 74,000 programs" },
          { metric: "Drill scan: 201 mutants × 500 programs", value: "164 killed · 37 survived" },
          { metric: "200,000-program run killed (SIGINT/SIGKILL) and resumed", value: "Byte-identical results" },
        ],
        note: "Measured on an Apple M3 with 8 threads. The stop rule fired at the same point for 1 and 8 workers, and every killed mutant failed within its first 10 programs. Zero failures on the original core says nothing about bugs uniform random programs rarely reach: two surviving mutants survive only because the uniform generator never produces a backward jump.",
      },
      limitations: [
        "Work in progress: 8 of 12 build steps are done. Final report formats, the calibration benchmark and release hardening (shrinker, Docker image, user guide) are still to come.",
        "The stop rule's defaults are placeholders until the calibration benchmark exists, so no claim about compute saved is made yet.",
        "The estimators come from software-fuzzing research; no claim of novelty is made.",
      ],
    },
  },
  {
    slug: "baremetal-triage-lab",
    title: "Bare-Metal Triage Lab",
    kind: "Personal project",
    tagline:
      "A miniature bare-metal AI-server data center on one laptop: servers provisioned from PXE boot into Kubernetes, then broken on purpose with a 12-fault catalog and diagnosed blind, by an automated triage tool and by me.",
    highlights: ["PXE to Kubernetes, 3 servers hands-free", "12-fault catalog, triage 3/3 at 2.0s median", "Blind manual drill: 2 of 3 diagnosed"],
    tags: ["KVM / libvirt", "PXE", "dnsmasq", "NetBox", "K3s", "Redfish", "cloud-init", "Python"],
    // Local repo only, not pushed yet: add `github` here once it's public
    links: {},
    categories: ["test-automation", "software"],
    caseStudy: {
      problem:
        "Reading about PXE boot or Kubernetes node failures is different from being handed three broken servers with no hints. I wanted honest, hands-on evidence of the day-to-day work behind AI infrastructure roles: provisioning compute from bare metal, keeping an inventory system as the source of truth, operating a cluster, and diagnosing failures under uncertainty.",
      flow: [
        { label: "Power on", detail: "Through a Redfish BMC emulator, the same API real server hardware exposes" },
        { label: "DHCP", detail: "dnsmasq leases the address NetBox says this server should have" },
        { label: "PXE boot", detail: "TFTP serves a signed GRUB bootloader over the network" },
        { label: "First boot", detail: "cloud-init sets the hostname, SSH key and Kubernetes agent" },
        { label: "Cluster join", detail: "The server joins the K3s cluster" },
        {
          label: "Qualified",
          detail: "Five checks across Redfish, SSH, virsh and kubectl, including a real test pod",
        },
      ],
      approach: [
        "A nested virtualization lab on one Apple Silicon Mac: an Ubuntu VM with real KVM acceleration running three \"bare-metal\" servers on a private bridge network, never connected to the Mac's real network.",
        "NetBox (DCIM and IPAM) is the single source of truth: DHCP and DNS records are generated from it every time, never edited by hand.",
        "A deployment state machine walks each server from registered through DHCP, power on, PXE, first boot and cluster join to qualified, logging every stage.",
        "A 12-fault catalog of realistic failures, from a typo'd MAC address and an MTU mismatch to clock skew, a dead network link, a disk failure and out-of-date firmware, each with real inject and revert steps and a runbook.",
        "An automated triage tool collects evidence from dnsmasq and nginx logs, SSH, kubectl, Redfish and NetBox, classifies it against known signatures, opens a ticket in SQLite and writes a handoff report grouped by the team that owns the fix.",
        "A blind mode seals a random set of faults, one per server, so both the tool and I can be tested without knowing what is broken.",
      ],
      myRole:
        "I designed the architecture and scope, made every cut-or-fallback call when a phase ran over its time box, verified every result against live evidence, and ran the blind manual drill myself with only standard command-line tools. The code was written by Claude Code under my direction.",
      results: {
        rows: [
          { metric: "Power-on to Kubernetes Ready (one server alone)", value: "6m 26s" },
          { metric: "Same, three servers at once on 6 vCPUs (median)", value: "~20 min" },
          { metric: "Automated triage, blind drill", value: "3 / 3 · 2.0s median" },
          { metric: "My blind manual diagnosis", value: "2 / 3 · ~13 min median" },
          { metric: "Faults verified live with a real symptom", value: "10 of 12" },
          { metric: "Runbooks written", value: "12" },
        ],
        note: "The fault I missed was a wrong PXE boot filename on a server that was running fine. It only breaks the next time that server boots from scratch, so every live health check passed. That miss showed the difference between runtime health monitoring and configuration auditing, which is why I count it among the most useful results.",
      },
      limitations: [
        "The BMC and firmware are emulated and the network is a software bridge inside one VM. Protocol behavior is real, but there is no physical hardware.",
        "IPMI could not be made to work in this environment; the failure was isolated to a third-party library's socket handling, so Redfish is the one BMC interface.",
        "Two of the 12 faults have working inject and revert steps, but their textbook symptom was not reproduced live, for documented reasons.",
        "Open bug: a true cold power-cycle showed the UEFI firmware never registered a boot entry for its own disk. After a time-boxed investigation, it is documented as a next step rather than claimed as fixed.",
      ],
    },
  },
  {
    slug: "inspection-station",
    title: "Automated Inspection & Reject Station",
    kind: "Personal project",
    tagline:
      "A simulated PLC inspection station verified like a safety-critical system: a spec-derived test plan, one Python harness for a simulation model and the live PLC runtime, and SQLite traceability.",
    highlights: ["24-scenario test plan, 24/24 on the model", "6 integration defects root-caused", "Live-validated over Modbus TCP"],
    tags: ["OpenPLC", "IEC 61131-3 Ladder Logic", "Python", "Pymodbus", "Modbus TCP", "pytest", "SQLite", "Docker"],
    links: { github: "https://github.com/MananShah25/auto-inspection-station" },
    categories: ["test-automation"],
    caseStudy: {
      problem:
        "A controller that decides whether each unit passes or gets pushed into a reject bin has to fail safe: a lost E-stop signal, an open guard, or a pusher that never confirms its stroke must stop motion and latch a fault. The goal was to verify that behavior against a written spec and keep evidence that can be audited.",
      approach: [
        "Spec first: the state machine, I/O map and a rung-by-rung ladder specification were written before any test code, and they serve as the test oracle.",
        "A seven-state controller with 19 field I/O points (12 inputs, 7 outputs), written in IEC 61131-3 ladder logic and running on the OpenPLC Runtime in Docker.",
        "Fail-safe design: healthy-high E-stop and guard inputs, latched fault codes, a rising-edge reset that only clears when every safety condition is healthy, an extend/retract interlock, and pusher motion confirmed by end-of-stroke sensors within 1,500 ms timeouts.",
        "A 24-scenario test plan in five categories (happy path, safety, fault handling, timing and traceability), each scenario executable as a Python test case.",
        "One harness, two fidelity levels: scenarios use named signals only, and a backend switch runs the same suite against an in-memory Python model or the live PLC runtime over Modbus TCP.",
        "Each completed test cycle is logged to SQLite with serial, result, failure reason and cycle time, with SQL reports for yield, ranked reject reasons, mean and p95 cycle time, and throughput.",
      ],
      results: {
        rows: [
          { metric: "Scenario suite on the in-memory model", value: "24 / 24 pass" },
          { metric: "Integration defects root-caused and fixed", value: "6" },
          { metric: "Live runtime over Modbus TCP", value: "Representative subset" },
          { metric: "Live traceability records", value: "PASS 833 ms · FAIL 753 ms" },
        ],
        note: "The live subset covered the ready state, a pass cycle, a reject cycle, E-stop, guard, both pusher timeouts, unstable vision, counters and SQLite records. Defects included scan-order bugs in state transitions, competing rungs driving the conveyor, and a fault timer bound to the wrong generated instance.",
      },
      limitations: [
        "Simulation only: every sensor, the vision result and the safety inputs are simulated signals, with no physical PLC, sensors or pneumatics. This is simulation-based testing with live-runtime validation, not hardware-in-the-loop.",
        "All 24 scenarios have run on the model; only a representative subset has run against the live runtime so far.",
        "Fault 160 (extend and retract commanded together) has no scenario yet.",
        "Cycle time is measured on the host, because the PLC's cycle-time register is not yet populated.",
      ],
    },
  },
  {
    slug: "neural-compression-pipeline",
    title: "2-Stage Neural Compression Pipeline",
    kind: "Team project",
    tagline:
      "Two FastAPI microservices: a noise-robust CNN reads handwritten digits, then a from-scratch adaptive Huffman coder compresses the result.",
    highlights: ["99.2–99.4% OCR accuracy", "9.2 ms p50 end-to-end", "~468K-parameter CNN"],
    tags: ["PyTorch", "FastAPI", "Docker", "CNN", "FGK Adaptive Huffman", "pytest"],
    links: { github: "https://github.com/SanikaMarathe/2-Stage-Neural-Compression-Pipeline" },
    categories: ["ai-ml", "software"],
    caseStudy: {
      problem:
        "Turn an image of handwritten digits into a compressed payload through two independent services, with OCR that holds up on noisy input and compression that needs no separately transmitted code table.",
      approach: [
        "The OCR service segments digits with Otsu thresholding and connected components, then classifies each with a VGG-style CNN (~468K parameters) trained on MNIST.",
        "Training augments data on the fly with clean, Gaussian (σ = 0.3) and 5% salt-and-pepper noise profiles, so the model learns noise-invariant features without a separate denoising step.",
        "The Huffman service implements FGK adaptive Huffman coding in pure Python: a single pass, with encoder and decoder trees kept in sync so no tree is transmitted.",
        "Both services run under Docker Compose, with benchmark scripts for accuracy, latency and compression quality.",
      ],
      results: {
        rows: [
          { metric: "OCR accuracy, clean", value: "99.4%" },
          { metric: "OCR accuracy, Gaussian noise (σ = 0.3)", value: "99.2%" },
          { metric: "OCR accuracy, salt & pepper (5%)", value: "99.2%" },
          { metric: "Full pipeline latency (p50 / p95 / p99)", value: "9.2 / 11.7 / 39.8 ms" },
          { metric: "Encoding efficiency, 99-character input", value: "0.91" },
        ],
        note: "Measured locally on an Apple M3 (MPS), 100 requests for latency.",
      },
      limitations: [
        "Short inputs expand rather than compress (ratio 1.40 at 5 characters) because adaptive Huffman pays a startup cost while its tree is sparse.",
        "The classifier is trained on MNIST digits only.",
      ],
    },
  },
  {
    slug: "chefpal",
    title: "ChefPal",
    kind: "Team project",
    tagline:
      "A multi-agent AI cooking companion: personalized recipes from your ingredients, allergy and diet filtering, and a real-time voice assistant.",
    highlights: ["Multi-agent LLM pipeline", "Allergy & diet filtering", "Live voice cooking assistant"],
    tags: ["GPT-4o-mini", "LangChain", "Streamlit", "React", "Matplotlib"],
    links: { github: "https://github.com/krishhhr/Code-Blooded" },
    categories: ["ai-ml", "software"],
    caseStudy: {
      credits: "Built with Arti Panchal and Krish Ranawat",
      problem:
        "Recipe suggestions usually ignore what is actually in your kitchen, your allergies, and your diet, and they stop helping once you start cooking.",
      approach: [
        "An ingredient-parsing agent extracts nutritional data and tags from raw ingredients.",
        "Recipes are filtered automatically against allergies and dietary restrictions, then tailored to taste preferences.",
        "A step-by-step cooking assistant with a real-time voice interface (React) gives hands-free guidance.",
        "Nutritional breakdowns are visualized with Matplotlib, all orchestrated with GPT-4o-mini through LangChain in a Streamlit app.",
      ],
    },
  },
  {
    slug: "text-to-image",
    title: "Text-to-Image Synthesis",
    kind: "Team project",
    tagline:
      "Generating bird images from text captions on CUB-200-2011 with a two-stage StackGAN (64×64 refined to 256×256) and GAN-INT-CLS, trained on IU's Big Red GPUs.",
    highlights: [],
    tags: ["StackGAN", "GAN-INT-CLS", "CUB-200-2011"],
    links: { github: "https://github.com/Vraj24/Text-to-Image" },
    categories: ["ai-ml"],
  },
  {
    slug: "gnvs-alumni-app",
    title: "GNVS Alumni App",
    kind: "Internship project",
    tagline:
      "An alumni and career-networking Android app (beta), built during my software developer internship at GNVS Institute.",
    highlights: [],
    tags: ["Android", "Firebase"],
    links: { github: "https://github.com/khushalrs/GNVS-AlumniApp-Beta" },
    categories: ["software"],
  },
];

// Update `status` if the PR gets merged or closed.
export const openSource: OpenSourceContribution[] = [
  {
    project: "Composio",
    repo: "ComposioHQ/composio",
    title: "fix(cli): normalize doubled-prefix tool slugs in permission overrides",
    url: "https://github.com/ComposioHQ/composio/pull/4636",
    number: 4636,
    status: "Open · under review",
    summary:
      "The Composio CLI prompted for permission on every call for some tools, because the server returned saved policies under stale doubled-prefix slugs (OUTLOOK_OUTLOOK_SEARCH_MESSAGES instead of OUTLOOK_SEARCH_MESSAGES). I traced the same pattern across 107 slugs in about 40 toolkits and added a general normalizer for both fresh and cached permission snapshots, where an existing canonical key always wins.",
    details: ["Fixes issue #4327", "5 new tests, 16/16 passing", "+205 / −2 lines"],
    tags: ["TypeScript", "CLI", "Testing"],
  },
];
