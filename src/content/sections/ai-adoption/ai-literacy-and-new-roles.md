---
title: AI literacy and new roles
level: foundational
order: 70
facts:
  - id: role-training
    text: Agentic AI adoption guidance recommends training tailored to engineers, product managers,
      domain leaders and compliance staff.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-operationalizing-agentic-ai/preparing-business.html
  - id: practice
    text: AI centers of excellence can use workshops and hackathons to teach employees how AI can solve
      business problems.
    source: https://aws.amazon.com/blogs/machine-learning/establishing-an-ai-ml-center-of-excellence/
  - id: poc
    text: Experiment uses practical pilot work to build capability while validating business value.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-2.html
  - id: responsible-training
    text: Enterprise AI training should cover responsible use as well as technical practice.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-enterprise-ready-gen-ai-platform/best-practices.html
  - id: mentoring
    text: Pairing AI specialists with domain experts helps transfer knowledge between roles.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-operationalizing-agentic-ai/preparing-business.html
  - id: new-roles
    text: AI workforce planning can move people from manual execution toward oversight and collaboration
      with AI.
    source: https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain4.html
  - id: strengths
    text: AI workforce planning should balance human critical thinking, empathy and creativity with AI
      capabilities.
    source: https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain4.html
  - id: handoff
    text: Agentic AI adoption needs explicit arrangements for passing decisions to people.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-operationalizing-agentic-ai/preparing-business.html
  - id: shared-language
    text: Technical and business teams working on AI need a shared language; business stakeholders should know what an agent is, how it works and which results it brings.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-operationalizing-agentic-ai/preparing-business.html
  - id: sequence
    text: AWS guidance recommends starting with broad information sessions for business and technology staff, then building deeper role-based training.
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-caf-people-perspective/cloud-fluency.html
  - id: aws-training
    text: AWS Training and Certification builds staff skills through digital courses, labs on AWS Skill Builder and certification exam preparation.
    source: https://aws.amazon.com/training/
  - id: hackathon
    text: Internal hackathons encourage experimentation and innovation at the start of AI adoption.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-1.html
  - id: business-builders
    text: Business users who build AI applications need basic training in AI, responsible AI principles, security and governance requirements.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/govern-architect-agentic-ai/governance-models.html
cards:
  - id: ai-adoption-037
    q: An AI adoption program offers the same detailed engineering course to product managers and
      compliance staff. What should change?
    a: Provide training matched to each role. People need the knowledge required for their own decisions
      and responsibilities.
    facts:
      - role-training
    trap: true
  - id: ai-adoption-038
    q: An organization reports high AI course completion, but staff cannot use AI on their work. What
      should the training lead add?
    a: Practical workshops, bounded pilots or hackathons. These let staff apply learning to business
      problems.
    facts:
      - practice
      - poc
    trap: true
  - id: ai-adoption-039
    q: A team is learning to use AI effectively but has received no guidance on appropriate use. What
      training gap should be closed?
    a: Responsible AI training. Workforce development should cover responsible use alongside practical
      skills.
    facts:
      - responsible-training
  - id: ai-adoption-040
    q: "AI takes over a routine manual step. How should the work of the people who did it change?"
    a: Move people toward oversight and collaboration. Preserve work that uses critical thinking,
      empathy and creativity.
    facts:
      - new-roles
      - strengths
  - id: ai-adoption-041
    q: A domain team understands its work but struggles to use a new AI agent. How can the adoption lead
      support applied learning?
    a: Pair domain experts with AI specialists. Mentoring connects business knowledge with AI expertise.
    facts:
      - mentoring
  - id: ai-adoption-042
    q: An AI-assisted process leaves employees unsure when to take over a decision. What should the team
      define?
    a: Explicit handoff arrangements. People need to know when an AI decision should be escalated to
      them.
    facts:
      - handoff
  - id: ai-adoption-098
    q: Staff have no AI knowledge and are anxious about it. Should the company start with an advanced course or broad awareness sessions?
    a: Broad awareness sessions for everyone. Role-based courses and hackathons build on that shared base.
    trap: true
    facts: [sequence]
  - id: ai-adoption-099
    q: Departments use the word "AI" for fixed rules, predictive models and assistants alike, so their plans cannot be compared. What should come first?
    a: A shared language with common terms and examples, so every team classifies a capability in the same way.
    facts: [shared-language]
  - id: ai-adoption-100
    q: Only the builders understand how an AI solution works. Which readiness gap is this, and how is it closed?
    a: A people and skills gap. Spread the knowledge to business staff through training and mentoring.
    facts: [shared-language, mentoring]
  - id: ai-adoption-101
    q: Which AWS resource helps a company close an AI skills gap?
    a: AWS Training and Certification, including AWS Skill Builder. It builds skills. It does not fix missing data, processes or governance.
    facts: [aws-training]
  - id: ai-adoption-102
    q: A company wants many new AI ideas and contacts between departments within a few days. Which activity fits better than a long course?
    a: An internal hackathon. It encourages people to experiment together.
    facts: [hackathon, practice]
  - id: ai-adoption-103
    q: Business staff begin to build their own AI applications with simple tools. Do they need responsible AI training?
    a: Yes. They need the basics of AI, responsible use, security and governance, even without technical skills.
    trap: true
    facts: [business-builders, responsible-training]
---
AI literacy is the understanding people need to use AI and judge its role in their work. Training should fit the decisions a person makes. A hackathon is a short event where participants build or test ideas together.

### How it works

1. Start with awareness for everyone: common terms, examples from work, limits and responsible use. Then match training to each role's responsibilities.
2. Add practical work through workshops, proofs of concept and hackathons. A proof of concept is a bounded test of an idea's feasibility.
3. Include responsible use and pair business experts with AI specialists.
4. Redesign work around oversight and collaboration. Clarify when decisions pass to people.

| Approach | Purpose |
|---|---|
| Awareness sessions | Give everyone the same basic terms and expectations |
| Role-based training | Teach the knowledge each role needs |
| Pilot or proof of concept | Build capability through practical work |
| Hackathon or workshop | Apply AI to business problems and find ideas |
| Responsible AI training | Teach appropriate use alongside capability |
| Mentoring | Connect specialist and domain knowledge |

### Exam cues

- If the question says completed courses but no applied ability, think practical work, because pilots and workshops develop experience.
- If the question says no AI knowledge at all, think awareness first, because advanced training needs a base.
- If the question says teams use AI terms differently, think a shared language, because plans cannot be compared without it.
- If the question says a skills gap and asks for an AWS resource, think AWS Training and Certification.
- If the question says different job responsibilities, think role-based learning, because required decisions differ.
- If the question says routine work becomes automated, think oversight, because people still contribute judgment and interpersonal skills.

### Remember

- Course completion alone leaves practical ability untested.
- Keep critical thinking, empathy and creativity in the work design.
- Define handoffs to people explicitly.

> **Trap:** Giving every role the same technical course can leave the knowledge needed for business or compliance decisions uncovered.
