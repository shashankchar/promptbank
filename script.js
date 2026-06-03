const fallbackPromptData = [
  {
    "id": "fashion-selfie-dress-transfer",
    "title": "Selfie To Dress Transfer Prompt",
    "category": "Fashion",
    "folder": "Fashion Try-On",
    "tags": [
      "face-swap",
      "outfit",
      "realistic"
    ],
    "tagline": "Replace model face with user selfie while preserving exact outfit details.",
    "prompt": "Use uploaded selfie as exact identity. Keep same face shape, skin tone, and hairline. Transfer exact dress from reference image including color, pattern, neckline, sleeves, texture, and accessories. Output photorealistic full-body shot with natural lighting and clean neck blending.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT Images"
  },
  {
    "id": "fashion-runway-identity-lock",
    "title": "Runway Identity Lock Prompt",
    "category": "Fashion",
    "folder": "Fashion Try-On",
    "tags": [
      "runway",
      "identity-preserve"
    ],
    "tagline": "Runway-style generation with strict face and garment consistency.",
    "prompt": "Generate runway fashion photo. Face must exactly match selfie identity. Garment must exactly match reference outfit shape, texture, and color. Keep realistic body proportions, dramatic studio lighting, and premium campaign quality.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "Gemini Image"
  },
  {
    "id": "fashion-ecommerce-flatlight",
    "title": "Ecommerce Product-Look Prompt",
    "category": "Fashion",
    "folder": "Fashion Try-On",
    "tags": [
      "ecommerce",
      "catalog"
    ],
    "tagline": "Clean ecommerce style with true product color and fit.",
    "prompt": "Create front-facing ecommerce model image using selfie face identity and reference garment. Maintain accurate fabric color, texture, and fit. Neutral background, balanced flat lighting, no artistic filters.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT Images"
  },
  {
    "id": "fashion-streetwear-tryon",
    "title": "Streetwear Try-On Prompt",
    "category": "Fashion",
    "folder": "Fashion Try-On",
    "tags": [
      "streetwear",
      "urban"
    ],
    "tagline": "Urban style output with exact outfit transfer and natural realism.",
    "prompt": "Generate urban streetwear portrait. Use selfie as exact face identity. Transfer exact jacket, pants, footwear, and accessories from reference. Preserve logo positions and layering. Cinematic city background with realistic shadows.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "Grok Imagine"
  },
  {
    "id": "fashion-traditionalwear-transfer",
    "title": "Traditional Wear Transfer Prompt",
    "category": "Fashion",
    "folder": "Fashion Try-On",
    "tags": [
      "traditional",
      "wedding"
    ],
    "tagline": "Traditional outfit transfer with embroidery and jewelry fidelity.",
    "prompt": "Apply selfie identity to model wearing reference traditional outfit. Keep embroidery, jewelry placement, draping, and fabric details exactly consistent. Preserve realistic skin tone and facial geometry.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT Images"
  },
  {
    "id": "fashion-golden-hour-portrait",
    "title": "Golden Hour Fashion Prompt",
    "category": "Fashion",
    "folder": "Fashion Try-On",
    "tags": [
      "outdoor",
      "golden-hour"
    ],
    "tagline": "Outdoor photorealistic output with warm evening light.",
    "prompt": "Create golden-hour outdoor fashion portrait. Keep selfie identity exact. Keep outfit from reference exact. Warm sunlight, soft edge shadows, high realism, no face warping.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "Gemini Image"
  },
  {
    "id": "fashion-editorial-cover-shot",
    "title": "Editorial Cover Shot Prompt",
    "category": "Fashion",
    "folder": "Fashion Try-On",
    "tags": [
      "editorial",
      "cover"
    ],
    "tagline": "Magazine editorial composition with identity and outfit lock.",
    "prompt": "Generate high-fashion editorial cover image. Face identity from selfie must remain exact. Outfit and styling from reference must be exact. Add premium contrast, soft skin detail, and clean composition for magazine cover.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT Images"
  },
  {
    "id": "fashion-sidepose-fabric-detail",
    "title": "Side Pose Fabric Detail Prompt",
    "category": "Fashion",
    "folder": "Fashion Try-On",
    "tags": [
      "side-pose",
      "fabric-detail"
    ],
    "tagline": "Side-angle output emphasizing texture and stitching details.",
    "prompt": "Create side-pose fashion image using selfie identity and reference outfit. Emphasize fabric folds, stitches, and seams. Keep exact outfit fit and accessory placement. Photorealistic output only.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "Grok Imagine"
  },
  {
    "id": "fashion-hijab-modest-tryon",
    "title": "Modest Fashion Try-On Prompt",
    "category": "Fashion",
    "folder": "Fashion Try-On",
    "tags": [
      "modest",
      "hijab"
    ],
    "tagline": "Modest-wear prompt with respectful styling and realism.",
    "prompt": "Generate modest fashion portrait with exact selfie identity and exact modest outfit reference. Keep headwear drape, fabric layering, and silhouette accurate. Natural face framing and realistic lighting.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT Images"
  },
  {
    "id": "fashion-luxury-campaign",
    "title": "Luxury Campaign Prompt",
    "category": "Fashion",
    "folder": "Fashion Try-On",
    "tags": [
      "luxury",
      "campaign"
    ],
    "tagline": "Premium ad-style generation for luxury fashion visuals.",
    "prompt": "Create premium luxury fashion campaign visual with exact selfie identity and exact reference garment. Use elegant lighting, precise skin rendering, premium color grade, and realistic garment texture.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "Gemini Image"
  },
  {
    "id": "fashion-fourpose-batch",
    "title": "4-Pose Batch Try-On Prompt",
    "category": "Fashion",
    "folder": "Fashion Try-On",
    "tags": [
      "batch",
      "poses"
    ],
    "tagline": "Generate front, 3/4, side, and walk poses with same look.",
    "prompt": "Generate four outputs using same selfie identity and same outfit reference: front pose, three-quarter pose, side pose, and walking pose. Keep outfit colors and fit identical in all outputs.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 1,
    "lastUsedAt": 1777355161040,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT Images"
  },
  {
    "id": "fashion-outfit-closeup-upperbody",
    "title": "Upper Body Outfit Prompt",
    "category": "Fashion",
    "folder": "Fashion Try-On",
    "tags": [
      "upper-body",
      "beauty-fashion"
    ],
    "tagline": "Focused chest-up output for makeup + neckline styling.",
    "prompt": "Create chest-up photorealistic portrait using selfie identity and upper garment details from reference. Preserve neckline pattern, jewelry, and makeup realism. Keep natural skin texture.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT Images"
  },
  {
    "id": "fashion-colorway-alternatives",
    "title": "Colorway Alternatives Prompt",
    "category": "Fashion",
    "folder": "Fashion Try-On",
    "tags": [
      "variants",
      "colorway"
    ],
    "tagline": "Generate controlled color variations while preserving fit.",
    "prompt": "Using same selfie identity and same outfit structure, generate 3 colorway alternatives: original, neutral tone, and bold tone. Keep fabric texture and silhouette unchanged.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "Grok Imagine"
  },
  {
    "id": "fashion-lookbook-carousel-set",
    "title": "Lookbook Carousel Set Prompt",
    "category": "Fashion",
    "folder": "Fashion Try-On",
    "tags": [
      "lookbook",
      "social"
    ],
    "tagline": "Create social-ready multi-image lookbook sequence.",
    "prompt": "Produce a 6-image lookbook set with exact selfie identity and exact outfit reference. Include close-up, full-body, movement, accessory detail, and back-angle shots. Maintain consistent face and outfit.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "Gemini Image"
  },
  {
    "id": "app-prd-complete",
    "title": "Complete PRD Prompt",
    "category": "App Development",
    "folder": "Product Specs",
    "tags": [
      "prd",
      "requirements"
    ],
    "tagline": "Generate a full product requirement document fast.",
    "prompt": "Act as a senior product manager and write a full PRD for [feature]. Include problem, scope, user stories, acceptance criteria, analytics, rollout, and risk plan.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT"
  },
  {
    "id": "app-api-contract-design",
    "title": "API Contract Design Prompt",
    "category": "App Development",
    "folder": "Backend",
    "tags": [
      "api",
      "contract"
    ],
    "tagline": "Create API endpoints, payloads, errors, and validation rules.",
    "prompt": "Design REST API contract for [feature]. Include endpoints, methods, request schema, response schema, status codes, validation rules, and sample payloads.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT"
  },
  {
    "id": "app-db-schema-from-feature",
    "title": "Feature To DB Schema Prompt",
    "category": "App Development",
    "folder": "Backend",
    "tags": [
      "database",
      "schema"
    ],
    "tagline": "Translate app feature into normalized database tables.",
    "prompt": "Given this feature [description], create database schema with tables, relationships, indexes, constraints, and migration plan.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "DeepSeek"
  },
  {
    "id": "code-refactor-safe-plan",
    "title": "Safe Refactor Plan Prompt",
    "category": "Code Learning",
    "folder": "Engineering",
    "tags": [
      "refactor",
      "safety"
    ],
    "tagline": "Step-by-step refactor strategy with rollback points.",
    "prompt": "Create a low-risk refactor plan for this module [module]. Include dependency map, sequencing, test strategy, rollback checkpoints, and definition of done.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT"
  },
  {
    "id": "code-bug-rootcause-table",
    "title": "Bug Root Cause Table Prompt",
    "category": "Code Learning",
    "folder": "Debugging",
    "tags": [
      "bug",
      "debug"
    ],
    "tagline": "Generate root-cause matrix and fix recommendations.",
    "prompt": "Analyze this bug report and produce: symptom table, likely root causes, reproduction steps, fix options, and verification checklist.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "DeepSeek"
  },
  {
    "id": "code-unit-test-generator",
    "title": "Unit Test Generator Prompt",
    "category": "Code Learning",
    "folder": "Testing",
    "tags": [
      "unit-test",
      "coverage"
    ],
    "tagline": "Create practical tests for normal, edge, and failure paths.",
    "prompt": "Generate unit tests for this function/class. Cover happy path, edge cases, invalid inputs, and error handling. Include mocks/stubs where needed.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT"
  },
  {
    "id": "marketing-content-calendar-30day",
    "title": "30-Day Content Calendar Prompt",
    "category": "Marketing",
    "folder": "Content Strategy",
    "tags": [
      "content",
      "calendar"
    ],
    "tagline": "Build a 30-day social content plan with themes and CTA.",
    "prompt": "Create a 30-day content calendar for [brand]. Include daily topic, format, hook, CTA, and success metric for each post.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT"
  },
  {
    "id": "marketing-ad-copy-variants",
    "title": "Ad Copy Variants Prompt",
    "category": "Marketing",
    "folder": "Ads",
    "tags": [
      "ads",
      "copywriting"
    ],
    "tagline": "Generate multiple ad angles for testing campaigns.",
    "prompt": "Write 12 ad copy variants for [product]. Include pain-point angle, aspiration angle, social proof angle, and urgency angle.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "Gemini"
  },
  {
    "id": "marketing-landing-page-outline",
    "title": "Landing Page Outline Prompt",
    "category": "Marketing",
    "folder": "Web Copy",
    "tags": [
      "landing-page",
      "conversion"
    ],
    "tagline": "High-conversion section-by-section landing page structure.",
    "prompt": "Create a conversion-focused landing page outline for [offer]. Include hero, benefits, proof, FAQs, objections, and CTA blocks.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT"
  },
  {
    "id": "content-youtube-script-viral",
    "title": "YouTube Script Prompt",
    "category": "Content Writing",
    "folder": "Video Content",
    "tags": [
      "youtube",
      "script"
    ],
    "tagline": "Hook-driven YouTube script structure for engagement.",
    "prompt": "Write a YouTube script for [topic] with hook in first 10 seconds, story arc, value points, retention loops, and strong CTA.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT"
  },
  {
    "id": "content-linkedin-post-maker",
    "title": "LinkedIn Post Builder Prompt",
    "category": "Content Writing",
    "folder": "Social Copy",
    "tags": [
      "linkedin",
      "personal-brand"
    ],
    "tagline": "Professional thought-leadership posts with strong structure.",
    "prompt": "Create 5 LinkedIn post drafts for [topic]. Use problem-insight-proof-CTA format and keep tone authoritative but simple.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT"
  },
  {
    "id": "content-newsletter-edition",
    "title": "Newsletter Edition Prompt",
    "category": "Content Writing",
    "folder": "Email",
    "tags": [
      "newsletter",
      "email"
    ],
    "tagline": "Create weekly newsletter issue with summary and CTA.",
    "prompt": "Write weekly newsletter edition for [audience]. Include intro note, key insights, 3 useful resources, and final CTA.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "Gemini"
  },
  {
    "id": "education-subject-study-map",
    "title": "Subject Study Map Prompt",
    "category": "Education",
    "folder": "Exam Prep",
    "tags": [
      "study",
      "roadmap"
    ],
    "tagline": "Map any subject into clear unit-wise learning plan.",
    "prompt": "Create a structured study map for [subject] with unit priorities, concept dependency order, revision cycles, and test checkpoints.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT"
  },
  {
    "id": "education-quick-revision-sheet",
    "title": "Quick Revision Sheet Prompt",
    "category": "Education",
    "folder": "Exam Prep",
    "tags": [
      "revision",
      "summary"
    ],
    "tagline": "Generate concise revision notes with memory cues.",
    "prompt": "Turn this chapter into quick revision sheet with formulas, keywords, memory triggers, and likely exam questions.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "DeepSeek"
  },
  {
    "id": "education-oral-viva-practice",
    "title": "Viva Practice Prompt",
    "category": "Education",
    "folder": "Interview Prep",
    "tags": [
      "viva",
      "practice"
    ],
    "tagline": "Practice viva with layered technical questioning.",
    "prompt": "Act as viva examiner. Ask 20 progressive questions on [topic], then provide ideal concise answers and follow-up counter questions.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT"
  },
  {
    "id": "education-project-report-writer",
    "title": "Project Report Writer Prompt",
    "category": "Education",
    "folder": "Academic Writing",
    "tags": [
      "report",
      "college"
    ],
    "tagline": "Generate college-ready project report structure.",
    "prompt": "Write project report for [project] including abstract, introduction, problem statement, methodology, implementation, results, and future scope.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT"
  },
  {
    "id": "business-30day-growth-plan",
    "title": "30-Day Growth Plan Prompt",
    "category": "Business Growth",
    "folder": "Strategy",
    "tags": [
      "growth",
      "kpi"
    ],
    "tagline": "Short-term execution plan with KPI checkpoints.",
    "prompt": "Create a 30-day growth plan for [business]. Include weekly goals, experiments, channels, KPI targets, and review cadence.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT"
  },
  {
    "id": "business-sales-script-builder",
    "title": "Sales Script Builder Prompt",
    "category": "Business Growth",
    "folder": "Sales",
    "tags": [
      "sales",
      "closing"
    ],
    "tagline": "Create practical sales call scripts by funnel stage.",
    "prompt": "Build sales scripts for discovery call, objection handling, follow-up, and close for [offer]. Keep tone consultative and confident.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "Gemini"
  },
  {
    "id": "business-pricing-strategy",
    "title": "Pricing Strategy Prompt",
    "category": "Business Growth",
    "folder": "Strategy",
    "tags": [
      "pricing",
      "positioning"
    ],
    "tagline": "Design tiered pricing with value communication.",
    "prompt": "Design pricing strategy for [product]. Include tier names, feature matrix, anchor pricing, discount boundaries, and positioning copy.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT"
  },
  {
    "id": "productivity-deepwork-schedule",
    "title": "Deep Work Schedule Prompt",
    "category": "Problem Solving",
    "folder": "Personal Productivity",
    "tags": [
      "focus",
      "schedule"
    ],
    "tagline": "Build distraction-proof daily execution schedule.",
    "prompt": "Create deep work schedule for my day with focus blocks, context switching limits, break rhythm, and shutdown checklist.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT"
  },
  {
    "id": "productivity-decision-framework",
    "title": "Decision Framework Prompt",
    "category": "Problem Solving",
    "folder": "Decision Making",
    "tags": [
      "decisions",
      "framework"
    ],
    "tagline": "Compare options with weighted scoring and risk view.",
    "prompt": "Help me decide between options A/B/C using weighted criteria, risk matrix, upside potential, and final recommendation.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "DeepSeek"
  },
  {
    "id": "filmmaking-short-reel-concept",
    "title": "Short Reel Concept Prompt",
    "category": "Filmmaking",
    "folder": "Video Production",
    "tags": [
      "reel",
      "story"
    ],
    "tagline": "Generate short-form cinematic reel concepts quickly.",
    "prompt": "Create 8 short cinematic reel concepts for [theme]. Each concept should include hook, scene idea, camera angle, and ending beat.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT"
  },
  {
    "id": "filmmaking-shotlist-builder",
    "title": "Shot List Builder Prompt",
    "category": "Filmmaking",
    "folder": "Video Production",
    "tags": [
      "shotlist",
      "camera"
    ],
    "tagline": "Convert script into practical shot-by-shot list.",
    "prompt": "Convert this script into production shot list with shot type, lens suggestion, movement, location notes, and continuity checks.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "Gemini"
  },
  {
    "id": "ai-system-agent-evaluation",
    "title": "AI Agent Evaluation Prompt",
    "category": "AI Systems",
    "folder": "AI Engineering",
    "tags": [
      "evaluation",
      "agents"
    ],
    "tagline": "Design measurable eval suite for AI agent quality.",
    "prompt": "Create evaluation framework for AI agent [use case] with task set, success metrics, failure modes, and benchmark scoring table.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT"
  },
  {
    "id": "ai-system-rag-pipeline-design",
    "title": "RAG Pipeline Design Prompt",
    "category": "AI Systems",
    "folder": "AI Engineering",
    "tags": [
      "rag",
      "architecture"
    ],
    "tagline": "Architect retrieval + generation pipeline for reliability.",
    "prompt": "Design robust RAG pipeline for [domain]. Include ingestion, chunking, retrieval strategy, reranking, prompt template, and guardrails.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "DeepSeek"
  },
  {
    "id": "learning-mastery-90day-plan",
    "title": "90-Day Mastery Plan Prompt",
    "category": "Learning Mastery",
    "folder": "Skill Growth",
    "tags": [
      "90day",
      "mastery"
    ],
    "tagline": "Structured plan from basics to advanced execution.",
    "prompt": "Build a 90-day mastery plan for [skill]. Include weekly objectives, project milestones, revision loops, and competency checkpoints.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT"
  },
  {
    "id": "learning-mastery-teachback",
    "title": "Teach-Back Learning Prompt",
    "category": "Learning Mastery",
    "folder": "Skill Growth",
    "tags": [
      "teach-back",
      "retention"
    ],
    "tagline": "Improve retention by explaining concepts clearly.",
    "prompt": "Teach me [topic], then ask me to explain it back. Evaluate my explanation, identify gaps, and give a tighter corrected explanation.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "Gemini"
  },
  {
    "id": "concept-logic-question-classifier",
    "title": "Question Concept Classifier Prompt",
    "category": "Concept Logic",
    "folder": "Reasoning",
    "tags": [
      "classification",
      "concepts"
    ],
    "tagline": "Classify question by concept before solving.",
    "prompt": "Given a question, classify the exact concept(s) involved and explain why those concepts apply in two lines.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "DeepSeek"
  },
  {
    "id": "concept-logic-solution-planner",
    "title": "Concept-Based Solution Planner Prompt",
    "category": "Concept Logic",
    "folder": "Reasoning",
    "tags": [
      "planner",
      "problem-solving"
    ],
    "tagline": "Convert concept selection into step-wise plan.",
    "prompt": "Given identified concepts, create a concise solution plan with logical steps, pitfalls, and verification checks without final numeric answer.",
    "images": [],
    "mainImage": "",
    "featuredInSlider": false,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1777248000000,
    "testedModel": "ChatGPT"
  },
  {
    "id": "meigen-2012005508769857710-nanobanana-pro-prompt",
    "title": "NanoBanana Pro Prompt",
    "category": "Cars",
    "folder": "Cars",
    "tags": [
      "NanoBanana Pro",
      "Meigen",
      "Cars"
    ],
    "tagline": "A black-and-white, high-contrast, ultra-glamorous street fashion editorial photograph taken with an ultra-wide-angle...",
    "testedModel": "NanoBanana Pro",
    "updatedAt": 1780429255811,
    "featuredInSlider": true,
    "images": [
      "meigen-2012005508769857710-0.jpg",
      "meigen-2012005508769857710-1.jpg"
    ],
    "prompt": "A black-and-white, high-contrast, ultra-glamorous street fashion editorial photograph taken with an ultra-wide-angle lens that creates the effect of a slight perspective deformation. A vertical composition in the center of a large urban space surrounded by high-rise buildings that rise up and converge to the center of the frame, forming a dramatic architectural geometry. It's a winter day, there is an uneven layer of snow and ice on the ground, the surface is matte, with the texture of frozen asphalt. The contrast is soft at the top of the frame due to the atmospheric haze. In the foreground is the young man standing closest to the camera. He's wearing large rectangular dark sunglasses. Hairstyle-short, with dense front\n\nstyling, partially disheveled, slight asymmetry of strands. The emotion is neutral, serious, and the gaze is directed directly into the lens. He is wearing a voluminous long coat with a massive collar, under which multi-layered clothes are visible, including a thick shirt with a pronounced checkered texture. A large heavy chain with massive links hangs on the chest, visually dominating the composition. Behind, to the left and right of the man, there are two men dressed identically in dark ensembles: thick coats or jackets, smooth fabrics that emphasize a strict silhouette. They wear large chains of a similar type, stacked on top of clothes. They wear dark sunglasses. They stand statically, strictly, with their legs slightly apart, arms lowered or gathered in front of them. Their figures create balance on the sides of the frame. On the left behind there is a sports car with a low wide body and a pronounced wedge-shaped front. The polished metal reflects the\n\nsurrounding buildings and the sky. The car is parked on a snow-covered surface next to a small city Christmas tree, surrounded by metal fences..\n\nThe fir tree is fluffy and rich in tone, contrasting with the smooth surfaces of cars and skyscrapers. The urban backdrop consists of densely packed skyscrapers stretching into the misty sky. Their glass and concrete facades create vertical rhythms. The light is diffused, wintry, soft, without pronounced shadows. The color scheme is a pure monochrome palette with deep shadows and even light areas. The processing is glossy, with a light feel of an advertising photo shoot, moderate grain, high sharpness in the foreground.",
    "mainImage": "meigen-2012005508769857710-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2012005508769857710",
    "resultImage": "meigen-2012005508769857710-0.jpg"
  },
  {
    "id": "meigen-2039956008555229561-nanobanana-pro-prompt",
    "title": "NanoBanana Pro Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "NanoBanana Pro",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "A cinematic portrait of an Asian woman standing in a quiet forest, captured in a spontaneous moment as she turns her...",
    "testedModel": "NanoBanana Pro",
    "updatedAt": 1780429256405,
    "featuredInSlider": true,
    "images": [
      "meigen-2039956008555229561-0.jpg"
    ],
    "prompt": "A cinematic portrait of an Asian woman standing in a quiet forest, captured in a spontaneous moment as she turns her head slightly back toward the camera. Soft sunlight filters through tall trees, creating dramatic patches of light and shadow across her face and body. A distinct vertical light leak streak cuts through the frame, adding a striking analog imperfection. Her hair moves gently in the breeze, with loose strands catching the light, adding natural motion and softness. She wears a simple light-colored blouse layered with dark suspenders, creating a subtle contrast against the deep forest tones. Her expression is calm, slightly distant, and introspective, with her eyes softly meeting the camera. The background is filled with blurred tree trunks and glowing bokeh highlights, creating depth and atmosphere. The color grading features rich teal shadows and warm orange highlights, giving a cinematic teal-and-orange contrast. The image has a strong analog film aesthetic with visible grain, soft haze, slight blur, and light distortion. Imperfect framing, natural light flare, and film burn elements enhance the nostalgic 35mm film look. Cinematic film still, dreamy and moody atmosphere, poetic forest setting, high detail, hd quality.",
    "mainImage": "meigen-2039956008555229561-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2039956008555229561",
    "resultImage": "meigen-2039956008555229561-0.jpg"
  },
  {
    "id": "meigen-2054219105956495361-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Anime",
    "folder": "Anime",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Anime"
    ],
    "tagline": "Generate a perfectly graphic designed poster of Shoe advertisement, The character should be in the Air with a pose...",
    "testedModel": "GPT Image 1",
    "updatedAt": 1780429257364,
    "featuredInSlider": true,
    "images": [
      "meigen-2054219105956495361-0.jpg"
    ],
    "prompt": "Generate a perfectly graphic designed poster of Shoe advertisement, The character should be in the Air with a pose that shows the Big joggers with green strips same as the shirt color. The outfit should be modern baggie cool outfit and a Big text in beautiful font perfectly merged in the background and the some other texts about the shoes and the company.",
    "mainImage": "meigen-2054219105956495361-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2054219105956495361",
    "resultImage": "meigen-2054219105956495361-0.jpg"
  },
  {
    "id": "meigen-2040303034115477755-nanobanana-pro-prompt",
    "title": "NanoBanana Pro Prompt",
    "category": "Fashion",
    "folder": "Fashion",
    "tags": [
      "NanoBanana Pro",
      "Meigen",
      "Fashion"
    ],
    "tagline": "A cinematic candid medium shot portrait of a man and a woman walking side by side along a bright urban walkway,...",
    "testedModel": "NanoBanana Pro",
    "updatedAt": 1780429257944,
    "featuredInSlider": true,
    "images": [
      "meigen-2040303034115477755-0.jpg"
    ],
    "prompt": "A cinematic candid medium shot portrait of a man and a woman walking side by side along a bright urban walkway, framed from the waist up. They move closely together, their shoulders nearly aligned, creating an intimate yet understated connection. The woman wears a fitted black dress, holding a jacket loosely over her arm, her posture relaxed and elegant. The man walks beside her in a tailored suit, his head slightly turned toward her with a soft, attentive expression, while she looks ahead with a calm and composed demeanor, a faint hint of a smile forming. The moment feels natural and unspoken, filled with quiet tension and subtle attraction. Strong midday sunlight casts sharp highlights and deep shadows across their faces and clothing, creating a high-contrast, slightly overexposed look. The background features a softly blurred urban corridor with repeating columns and architectural lines. The image has a strong analog film aesthetic with visible grain, slight blur, color distortion, and nostalgic texture. Colors feel slightly faded with warm, muted tones. Imperfect framing, subtle motion softness, and natural light flare create the feeling of a fleeting moment captured on 35mm film. Cinematic film still, dreamy and poetic mood, intimate and quiet romantic energy, vintage street photography, lo-fi aesthetic, high detail, hd quality.",
    "mainImage": "meigen-2040303034115477755-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2040303034115477755",
    "resultImage": "meigen-2040303034115477755-0.jpg"
  },
  {
    "id": "meigen-2051586414090109040-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "A stunning high-fashion advertisement photo of a young woman wearing a deep teal oversized hoodie with black and...",
    "testedModel": "GPT Image 1",
    "updatedAt": 1780429258922,
    "featuredInSlider": true,
    "images": [
      "meigen-2051586414090109040-0.jpg",
      "meigen-2051586414090109040-1.jpg"
    ],
    "prompt": "A stunning high-fashion advertisement photo of a young woman wearing a deep teal oversized hoodie with black and white geometric stripe accents, holding an OPPO Find X9 Ultra smartphone up to cover her left eye, phone back facing the camera showcasing the Hasselblad quad-camera system with premium Moonlight Silver glass back, deep midnight teal solid background, OPPO logo in clean white badge at top center, bold white text at bottom reads 'Find X9 Ultra — See Further. Shoot Sharper.', dramatic cinematic studio lighting, ultra sharp, 4K commercial photography quality, editorial fashion campaign style, professional color grading, luxury tech advertisement aesthetic, portrait orientation 3:4",
    "mainImage": "meigen-2051586414090109040-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2051586414090109040",
    "resultImage": "meigen-2051586414090109040-0.jpg"
  },
  {
    "id": "meigen-2049403600594747482-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Cars",
    "folder": "Cars",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Cars"
    ],
    "tagline": "Luxury fashion advertisement poster, ultra-premium editorial style (Gucci aesthetic), soft warm beige gradient...",
    "testedModel": "GPT Image 1",
    "updatedAt": 1780429260089,
    "featuredInSlider": true,
    "images": [
      "meigen-2049403600594747482-0.jpg"
    ],
    "prompt": "Luxury fashion advertisement poster, ultra-premium editorial style (Gucci aesthetic), soft warm beige gradient background with subtle shadows and depth.\nA confident elegant young woman posing naturally beside a minimal stool, wearing flowy high-waist wide-leg trousers (rich warm brown) and a silky cream blouse, soft curls, minimal gold jewelry, cinematic soft lighting, realistic skin texture, high-end fashion photography.\nClean modern layout with strong hierarchy and spacing:\nLeft side: Large vertical text “TROUSERS” in premium serif font (Didot / Bodoni style), high letter spacing, slightly faded brown tone.\nSmall vertical subtext: “EFFORTLESS STYLE. PERFECT FIT.” in thin sans-serif, minimal and elegant.\nRight side product card:\nRounded soft card showing zoomed-in waist detail (same outfit as model)\nTitle: “HIGH WAIST” in serif font\nSubtext: Flattering Fit, All-Day Comfort in light sans-serif\nSoft shadow and subtle border\nBelow:\nColor swatches (navy, beige, taupe, black), perfectly aligned, evenly spaced\nSizes row (XS S M L) styled as premium pill buttons\n“S” filled\nothers outlined\nRemove unnecessary text like heights, keep layout minimal and breathable.\nOverall look:\nHigh fashion magazine aesthetic\nClean spacing, grid aligned\nSoft shadows, subtle gradients\nUltra realistic, sharp, 4K, luxury branding feel",
    "mainImage": "meigen-2049403600594747482-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2049403600594747482",
    "resultImage": "meigen-2049403600594747482-0.jpg"
  },
  {
    "id": "meigen-2049452842931630202-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "Create a premium modern beverage advertisement poster in a vertical 3:4 format featuring a stylish young female model...",
    "testedModel": "GPT Image 1",
    "updatedAt": 1780429261167,
    "featuredInSlider": true,
    "images": [
      "meigen-2049452842931630202-0.jpg"
    ],
    "prompt": "Create a premium modern beverage advertisement poster in a vertical 3:4 format featuring a stylish young female model crouching confidently in a bright urban indoor hallway with colorful graffiti wall art on one side and clean minimal architecture on the other, giving a trendy streetwear lifestyle vibe. The model wears casual fashionable clothes such as a red oversized jacket, white inner top, black joggers, and white sneakers, looking directly at the camera with a cool confident expression. In the foreground, a giant realistic fruit juice bottle is held toward the camera in forced perspective, dominating the composition with sharp focus and glossy reflections. The bottle should have a completely different fictional brand name such as “VIVAJUICE” in bold modern typography, with attractive fruit illustrations on the label and flavor text like “Sunrise Mango” or “Tropical Burst.” At the top left, place the brand logo and a catchy tagline like “Drink Fresh. Live Bold.” Across the top center, add huge bold overlapping typography reading “PURE AS NATURE” or “FRESH EVERY SIP” in contrasting colors like dark green and mint. Below the headline, include 4 clean icon-based feature badges in a row with text such as “NO ADDED SUGAR,” “100% NATURAL,” “NO PRESERVATIVES,” and “NOT FROM CONCENTRATE.” At the bottom right, display three smaller bottle variants in different flavors neatly arranged. Use soft natural lighting mixed with commercial studio polish, realistic shadows, shallow depth of field, glossy floor reflections, and a premium energetic eCommerce campaign aesthetic inspired by modern Instagram and billboard ads.",
    "mainImage": "meigen-2049452842931630202-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2049452842931630202",
    "resultImage": "meigen-2049452842931630202-0.jpg"
  },
  {
    "id": "meigen-2018707915008618763-nanobanana-pro-prompt",
    "title": "NanoBanana Pro Prompt",
    "category": "Fashion",
    "folder": "Fashion",
    "tags": [
      "NanoBanana Pro",
      "Meigen",
      "Fashion"
    ],
    "tagline": "A studio-style close-up editorial portrait of a person with strong, well-defined facial features and slightly...",
    "testedModel": "NanoBanana Pro",
    "updatedAt": 1780429261835,
    "featuredInSlider": true,
    "images": [
      "meigen-2018707915008618763-0.jpg",
      "meigen-2018707915008618763-1.jpg"
    ],
    "prompt": "A studio-style close-up editorial portrait of a person with strong, well-defined facial features and slightly imperfect, natural skin texture. The subject wears a black tailored turtleneck with sharp, clean lines, layered under a high-collared black jacket in a minimalist contemporary fashion style.The subject wears semi-transparent orange acetate sunglasses — rectangular frames with softly rounded edges, glossy finish, and amber gradient lenses — serving as the only colored element in the image.Color concept: selective color photography — monochrome black-and-white image with only the sunglasses in vivid orange.\nMood is calm and confident, serious expression, direct gaze into the camera.\nLighting is soft frontal studio light with gentle shadows, even skin tones, cinematic contrast, and visible natural skin texture. Shot on a professional portrait camera, f/2.0, ISO 100, 1/125s. High resolution, ultra-sharp focus on the face.\n\nStyle: editorial luxury fashion portrait, photorealistic, professional studio photography, no illustration, no painterly effects.",
    "mainImage": "meigen-2018707915008618763-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2018707915008618763",
    "resultImage": "meigen-2018707915008618763-0.jpg"
  },
  {
    "id": "meigen-2019338808009920744-nanobanana-pro-prompt",
    "title": "NanoBanana Pro Prompt",
    "category": "Anime",
    "folder": "Anime",
    "tags": [
      "NanoBanana Pro",
      "Meigen",
      "Anime"
    ],
    "tagline": "A minimalist cinematic colored poster featuring a [Character Name]’s portrait from shoulders to the top of the head....",
    "testedModel": "NanoBanana Pro",
    "updatedAt": 1780429262393,
    "featuredInSlider": true,
    "images": [
      "meigen-2019338808009920744-0.jpg"
    ],
    "prompt": "A minimalist cinematic colored poster featuring a [Character Name]’s portrait from shoulders to the top of the head. The face is reconstructed using a small number of large, square-cut paper fragments arranged in a simple grid [around 4x5 or 5x6 pieces]. Each paper fragment contains a disjointed part of the face which together reconstruct the portrait. The internal paper fragments constituting the face are not perfectly flat; many have slightly curled edges and lifted corners, casting tiny, realistic shadows that give them a three-dimensional, tacked-down appearance. 4 of these squares have subtle black handwritten [text1, text2, text3, text4] directly on the skin/image. Scattered irregularly around the outer perimeter of this central grid in various randomly placed positions (not confined to the corners), several [Sticky Note Color] sticky notes are attached to the [Color] wall, containing handwritten [External Text Content, e.g., iconic quotes]. The overall layout is slightly irregular with visible gaps between the pieces showing [Color] concrete wall background. Realistic paper texture throughout, high-end studio lighting emphasizing the lifted edges, sharp focus on ink and paper grain.",
    "mainImage": "meigen-2019338808009920744-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2019338808009920744",
    "resultImage": "meigen-2019338808009920744-0.jpg"
  },
  {
    "id": "meigen-2057349206025847224-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Cars",
    "folder": "Cars",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Cars"
    ],
    "tagline": "Create a bold Y2K Japanese street-editorial collage poster with a clean high-fashion magazine aesthetic, gritty paper...",
    "testedModel": "GPT Image 1",
    "updatedAt": 1780429263418,
    "featuredInSlider": true,
    "images": [
      "meigen-2057349206025847224-0.jpg"
    ],
    "prompt": "Create a bold Y2K Japanese street-editorial collage poster with a clean high-fashion magazine aesthetic, gritty paper textures, torn magazine cutouts, distressed ink splashes, and urban Tokyo-inspired design.\n\nMain composition: one large cinematic close-up portrait at the top with intense eye focus, natural skin texture, glossy lips, messy tied-up hair, no glasses, soft dramatic lighting, confident innocent expression, ultra-realistic fashion photography style.\n\nBottom composition: only 2 smaller portrait collage frames showing different facial expressions and angles, styled like ripped polaroids taped onto the poster.\n\nDesign elements: oversized bold Japanese typography, minimal English text, subtle Japanese street signs, barcode stickers, newspaper scraps, vintage grunge textures, paint strokes, film grain, tape pieces, layered paper collage effects, and premium editorial magazine layout aesthetics.\n\nStyle: edgy yet clean, modern Japanese fashion zine, cinematic shadows, sharp eye detail, RAW DSLR realism, editorial streetwear moodboard, premium graphic design, ultra detailed, 8K, balanced neutral tones, no pink aesthetic, no bubbles, no cartoon vibe.",
    "mainImage": "meigen-2057349206025847224-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2057349206025847224",
    "resultImage": "meigen-2057349206025847224-0.jpg"
  },
  {
    "id": "meigen-2052398818533220652-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Cars",
    "folder": "Cars",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Cars"
    ],
    "tagline": "Highly detailed technical blueprint sketch and realistic 3D–render fusion of a custom modified car 2027 BMW iM3....",
    "testedModel": "GPT Image 1",
    "updatedAt": 1780429264281,
    "featuredInSlider": true,
    "images": [
      "meigen-2052398818533220652-0.jpg",
      "meigen-2052398818533220652-1.jpg"
    ],
    "prompt": "Highly detailed technical blueprint sketch and realistic 3D–render fusion of a custom modified car 2027 BMW iM3.\nTransform the car into a tuned concept blueprint with an aggressive lowered stance, wide-body aesthetic (adapted to match the real car’s form), and bold racing stripe accents matching or enhancing the original photo colors.\nAdd large aftermarket-style wheels inspired by the car in the photo (accurate spoke design & size), sharp LED-like lighting details, and sporty aerodynamic additions such as front spoiler, side skirts, rear diffuser, and small spoiler — all adjusted realistically to the BMW iM3’s geometry.\nSurround the main render with precise engineering-style blueprint elements: multiple orthographic views (front, rear, side, top) derived from the reference photo, construction lines, mm-dimensions, exploded-view details for wheels, suspension, and body kit components.\nArt style combines pencil/ink drafting with fine cross-hatching, clean annotations, and a photorealistic shaded center render.\nBlueprint background in soft light-blue or sepia technical-paper texture, ultra-detailed, professional automotive concept-design composition.\n--ar 9:16",
    "mainImage": "meigen-2052398818533220652-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2052398818533220652",
    "resultImage": "meigen-2052398818533220652-0.jpg"
  },
  {
    "id": "meigen-2052602437530243303-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "​High-end fashion editorial photography, portrait of a young East Asian woman with long wavy dark hair wearing...",
    "testedModel": "GPT Image 1",
    "updatedAt": 1780429265371,
    "featuredInSlider": true,
    "images": [
      "meigen-2052602437530243303-0.jpg"
    ],
    "prompt": "​High-end fashion editorial photography, portrait of a young East Asian woman with long wavy dark hair wearing oversized tortoise-shell sunglasses. She is dressed in a premium brown suede trucker jacket layered over a textured chocolate brown blouse and classic blue denim jeans. She wears a minimalist gold chain with a large amber-colored teardrop pendant. The background is a clean, neutral studio wall with soft, diffused cinematic lighting. The composition features bold white typography on the left side reading [MANGO] in a modern sans-serif font, and smaller text on the right reading [DISCOVER THE HITS OF THE MOMENT]. 8k resolution, hyper-realistic, sharp focus, Shot on 85mm lens, minimalist aesthetic.\n\n​Key Elements for Recreation\n\n​Lighting: Use terms like \"soft diffused studio light\" or \"clamshell lighting\" to avoid harsh shadows on the face and maintain the soft texture of the suede.\n\n​Wardrobe: Specifying \"suede texture\" is crucial for the AI to capture the matte, tactile feel of the jacket seen in the original.\n\n​Typography: Most AI generators still struggle with specific layouts. You may need to generate the clean image first and then overlay the \"MANGO\" text using a design tool like Canva or Photoshop to get the exact branding placement.\n\n​Framing: A \"medium shot\" or \"waist-up portrait\" ensures the focus remains on the accessories and the jacket's silhouette",
    "mainImage": "meigen-2052602437530243303-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2052602437530243303",
    "resultImage": "meigen-2052602437530243303-0.jpg"
  },
  {
    "id": "meigen-2047729312384901449-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "A hyper-realistic premium product advertisement featuring an oversized futuristic comfort clog placed on a smooth...",
    "testedModel": "GPT Image 1",
    "updatedAt": 1780429266182,
    "featuredInSlider": true,
    "images": [
      "meigen-2047729312384901449-0.jpg"
    ],
    "prompt": "A hyper-realistic premium product advertisement featuring an oversized futuristic comfort clog placed on a smooth glossy reflective floor. A modern model dressed in soft neutral-toned athleisure (off-white / beige) stands slightly leaning against the giant shoe with a relaxed, confident posture.\n\nBackground: clean gradient blending soft sky blue into subtle lavender tones, with massive bold typography in the background reading “STEP INTO EASE” in a modern sans-serif font, stretched vertically and partially behind the subject.\n\nLighting: high-end studio lighting with soft highlights, gentle reflections on the floor, and subtle rim light outlining the model and product for depth.\n\nComposition: editorial magazine layout, perfectly centered subject, strong negative space, luxury branding feel.\n\nAdditional text (small, minimal placement at bottom): “Designed for all-day comfort. Made to move with you.”\n\nStyle: ultra-clean, Apple-style minimalism meets fashion campaign, hyper-realistic, premium commercial photography, 8K, sharp details.",
    "mainImage": "meigen-2047729312384901449-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2047729312384901449",
    "resultImage": "meigen-2047729312384901449-0.jpg"
  },
  {
    "id": "meigen-2047700936605479334-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "Avant-garde fashion advertisement, oversized futuristic sunglasses positioned like sculpture, model casually seated...",
    "testedModel": "GPT Image 1",
    "updatedAt": 1780429266979,
    "featuredInSlider": true,
    "images": [
      "meigen-2047700936605479334-0.jpg"
    ],
    "prompt": "Avant-garde fashion advertisement, oversized futuristic sunglasses positioned like sculpture, model casually seated on the frame as if furniture, giant word \"VISION\" behind in bold white typography, powder blue studio background, reflective floor, luxury eyewear campaign aesthetic, ultra-clean layout, editorial magazine styling, 1:1",
    "mainImage": "meigen-2047700936605479334-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2047700936605479334",
    "resultImage": "meigen-2047700936605479334-0.jpg"
  },
  {
    "id": "meigen-2051857538656903524-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "ACT AS: Apple × Nike hybrid product designer (graphic-first, not cinematic) PROJECT TITLE: “BASS, WITHOUT TRYING.”...",
    "testedModel": "GPT Image 1",
    "updatedAt": 1780429268445,
    "featuredInSlider": true,
    "images": [
      "meigen-2051857538656903524-0.jpg",
      "meigen-2051857538656903524-1.jpg"
    ],
    "prompt": "ACT AS:\nApple × Nike hybrid product designer (graphic-first, not cinematic)\n\nPROJECT TITLE:\n“BASS, WITHOUT TRYING.”\n\nFORMAT:\n4:5 vertical, ultra-clean, product-first poster\n\nSTYLE DNA:\nFlat minimalism × bold typography × strong color blocking × hyper-clean product\n\n🧠 CORE INTENT:\nEffortless impact.\n\nNot loud visually.\nBut strong.\n\n🎬 LAYOUT (THIS IS KEY):\n\nBACKGROUND:\nPure white canvas\n\nCOLOR BLOCK:\nRounded rectangle (dominant)\n→ JBL orange\n→ flat gradient (very subtle, not glowing)\n\nGIANT TYPE:\n“BASS”\n\n- ultra-bold sans-serif\n- tight kerning\n- fills frame\n- partially cropped\n- sits BEHIND subject\n\ncolor:\nslightly darker orange than block\n\nNO effects.\n\n👤 SUBJECT:\n\n- female model (editorial, calm)\n- neutral face (no hype)\n- slight low angle\n\nPOSE:\n- holding headphones toward camera\n- minimal body twist\n\nOUTFIT:\n- muted tones (off-white / brown)\n\n🎧 PRODUCT:\n\nJBL headphones\n\nPOSITION:\n- extreme foreground (forced perspective)\n- very clean\n- slightly tilted\n\nDETAIL:\n- sharp edges\n- no over-texture\n- no scratches\n- product = hero\n\n✨ LIGHTING:\n\n- flat studio light\n- soft shadow only\n- no rim light drama\n\n🎨 COLOR:\n\n- orange + white\n- minimal palette\n- no saturation spikes\n\n✍️ TYPOGRAPHY:\n\nTOP LEFT:\nJBL logo\n\nTOP RIGHT:\n“Signature JBL Bass.”\n\nMID LEFT (pill):\n“LIVE 770NC”\n\nBOTTOM:\n\n“Power you feel.\nNothing you don’t.”\n\n📊 FEATURES (CLEAN STRIP):\n\nsimple icons, no glass:\n\n- Deep Bass  \n- ANC  \n- 65H Battery  \n- Dual Connect  \n\n📐 RULE:\n\nEverything must feel:\nflat\ncontrolled\nintentional\n\nNO cinematic energy\n\nBoat \n\n4:5 vertical premium headphone campaign poster, ultra-clean high-energy composition, boAt Nirvana 751 ANC\n\nSTYLE:\nNike-level graphic clarity × JBL energy control × Indian Gen-Z identity\n\nBACKGROUND:\npure white canvas\n\nMAIN BLOCK:\nlarge rounded rectangle, deep navy to electric blue gradient, smooth and premium, no texture\n\nTYPOGRAPHY:\ngiant bold “LOUD” text, ultra-bold sans-serif, tight kerning, slightly condensed, cropped edges, flat color, subtle duplication offset\n\nSUBJECT:\nyoung Indian Gen-Z model, confident expression, direct eye contact, slight smirk, relaxed stance, minimal movement, wearing street casual outfit (neutral tones with blue accents)\n\nPRODUCT:\nboAt Nirvana 751 ANC headphones, clean matte black, strong logo visibility, extreme foreground perspective, slight tilt, crisp edges, controlled reflections\n\nSECONDARY PRODUCT:\nworn naturally by subject\n\nLIGHTING:\nsoft frontal key light, electric blue rim light, subtle red accent highlight, medium contrast shadows\n\nSOUND VISUAL:\nminimal waveform arcs in electric blue, clean, subtle glow, no particles or chaos\n\nTYPOGRAPHY DETAILS:\ntop left: boAt logo\ntop right: “Signature boAt Bass.”\nmid left pill: “NIRVANA 751 ANC”\nbottom right text: “Play louder. Own your sound.”\n\nFEATURE STRIP:\nflat clean grid with icons:\n- Beast Mode Bass\n- Active Noise Cancellation\n- 65H Playtime\n- ASAP Charge\n\nCAMERA:\n50mm lens, slight low angle, sharp focus, high clarity, no cinematic blur\n\nRENDER:\nclean, premium, high contrast but controlled, no noise, no over-effects",
    "mainImage": "meigen-2051857538656903524-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2051857538656903524",
    "resultImage": "meigen-2051857538656903524-0.jpg"
  },
  {
    "id": "meigen-2052209704231985504-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "Create a bold Y2K pop-street editorial collage featuring a young person as the central subject, combining playful...",
    "testedModel": "GPT Image 1",
    "updatedAt": 1780429269036,
    "featuredInSlider": true,
    "images": [
      "meigen-2052209704231985504-0.jpg",
      "meigen-2052209704231985504-1.jpg",
      "meigen-2052209704231985504-2.jpg"
    ],
    "prompt": "Create a bold Y2K pop-street editorial collage featuring a young person as the central subject, combining playful graffiti typography, orange poster background, sticker-like graphic elements, and fashion magazine layout energy.\n\nMAIN SUBJECT AND FRAMING:\nPlace the young person on the right side of the composition in a close-up to upper-body portrait. The face should be large and dominant, cropped from the chest upward, with the subject slightly leaning forward into the frame. The composition should feel asymmetrical, with graphic typography filling the left side and the subject anchoring the right side.\n\nDo not control or describe the hairstyle.\n\nOUTFIT DETAIL:\nStyle the subject in a minimal black streetwear outfit. They wear a black turtleneck or high-neck top with a soft fitted silhouette, creating a clean dark shape against the bright orange background. Add a black beret or rounded cap with a small embroidered logo detail on the front, giving the look a stylish retro street-fashion feeling.\n\nAdd a small colorful cheek sticker or decorative bandage on one cheek, with cute tiny graphic details, making the styling feel playful and idol-like. Keep the outfit mostly black so the blue graffiti typography and orange background stand out strongly.\n\nBEHAVIOUR AND BODY LANGUAGE:\nThe subject’s body language should feel calm, closed-off, and slightly moody. The shoulders are relaxed but slightly rounded forward, creating a soft guarded posture. The head tilts subtly downward and to the side, giving the portrait a cool detached attitude.\n\nThe subject does not need a big hand gesture in the main portrait; instead, the behaviour comes from the face angle, lowered posture, and intense sideways eye movement. The pose should feel like someone caught in a quiet bratty moment, not fully engaging with the viewer.\n\nFACIAL EXPRESSION:\nThe expression is pouty, serious, and mildly irritated in a fashionable way. The lips are softly pushed forward into a small pout, brows slightly tense, and the eyes look sideways with a suspicious or unimpressed gaze. The mood should feel bratty, stylish, aloof, and quietly rebellious.\n\nGRAPHIC BACKGROUND:\nUse a saturated orange background with a large white starburst shape behind the subject’s head and shoulders. The starburst should create strong comic-book energy and make the face pop.\n\nAdd hand-drawn black scribble text across the orange background, like messy diary writing or lyric notes. Include phrases such as:\n“EENIE MEENY MINEY MO”\n“4:03”\n“LOVE DAY”\n“HIDE YOUR LOVE”\n“BOYZ”\nThe handwriting should look playful, imperfect, thin, and chaotic, but still visually controlled.\n\nMAIN TYPOGRAPHY:\nPlace a large blue graffiti-style word “Your Name” across the left-center area. The letters should be chunky, rounded, irregular, and outlined in thick black, like a playful bubble graffiti tag. The typography should overlap slightly with the subject’s face area without blocking the eyes.\n\nAdd pink star sparkle stickers around the face and cap area, giving a cute pop-idol accent.\n\nBOTTOM FILMSTRIP:\nAt the bottom of the composition, add a horizontal filmstrip with four rectangular photo panels. These panels show smaller full-body and close-up poses of the same young person wearing the same black outfit.\n\nPanel pose ideas:\n1. Side close-up portrait with head tilted back slightly, cheek sticker visible, eyes looking away.\n\n2. Full-body stance with legs apart, hands near pockets or belt area, posture confident and relaxed.\n\n3. Repeated close-up side portrait for rhythmic collage effect.\n\n4. Repeated full-body stance, slightly different angle or crop.\n\nThe filmstrip should feel like a fashion contact sheet or idol editorial preview.\n\nMOOD AND STYLE:\nThe overall mood should be playful, bratty, nostalgic, and street-fashion inspired. It should feel like a Y2K teen magazine layout mixed with graffiti poster design, idol concept styling, and scrapbook-like pop graphics.",
    "mainImage": "meigen-2052209704231985504-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2052209704231985504",
    "resultImage": "meigen-2052209704231985504-0.jpg"
  },
  {
    "id": "meigen-2054012494319145184-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Cars",
    "folder": "Cars",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Cars"
    ],
    "tagline": "Create a photorealistic premium product campaign poster in a 4:5 vertical aspect ratio. Product: [PRODUCT NAME] Brand...",
    "testedModel": "GPT Image 1",
    "updatedAt": 1780429269845,
    "featuredInSlider": true,
    "images": [
      "meigen-2054012494319145184-0.jpg",
      "meigen-2054012494319145184-1.jpg"
    ],
    "prompt": "Create a photorealistic premium product campaign poster in a 4:5 vertical aspect ratio.\n\nProduct: [PRODUCT NAME]\nBrand style: [BRAND / PREMIUM / LUXURY / TECH / BEAUTY / FOOD / DRINK]\nMain subject: A confident model holding or presenting the product close to the camera, with the product in sharp focus and the model slightly behind it. Use a strong perspective angle so the product feels powerful, premium, and hero-like.\n\nBackground:\nUse a clean studio background with a large rounded rectangle panel behind the subject. The panel color should match the product theme: [COLOR THEME]. Add subtle oversized typography or abstract product-related shapes in the background, softly blended and partially hidden behind the subject.\n\nLighting:\nCinematic softbox lighting, realistic shadows, premium commercial photography, glossy highlights on the product, clean reflections, sharp details, high-end advertising look.\n\nComposition:\nTop-left: small minimalist brand logo placeholder.\nTop-right: short tagline: “[TAGLINE]”\nMiddle-left: small glassmorphism label with product name: “[PRODUCT NAME]”\nBottom-right: short product description:\n“[ONE-LINE BENEFIT 1]\n[ONE-LINE BENEFIT 2]\n[ONE-LINE BENEFIT 3]”\n\nBottom section:\nAdd four clean feature cards with minimal black icons and short labels:\n1. [FEATURE 1]\n2. [FEATURE 2]\n3. [FEATURE 3]\n4. [FEATURE 4]\n\nStyle:\nPremium campaign poster, realistic product photography, minimalistic layout, modern typography, clean negative space, luxury branding, high detail, cinematic advertising, professional commercial poster, ultra-realistic, sharp focus, elegant shadows.\n\nAvoid:\nmessy text, extra logos, distorted product, wrong spelling, low-quality graphics, cartoon style, over-saturated colors.",
    "mainImage": "meigen-2054012494319145184-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2054012494319145184",
    "resultImage": "meigen-2054012494319145184-0.jpg"
  },
  {
    "id": "meigen-2050573342860616117-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "【用户输入】 品牌名：[填写品牌名，可为真实品牌或虚构品牌] 品牌缩写 / 主视觉大字：[填写1-6个字母或汉字，例如 STAR / COSTA / HEYTEA / 椰殿] 产品名：[填写具体饮品名，例如 森林冷萃咖啡 /...",
    "testedModel": "GPT Image 1",
    "updatedAt": 1780429270626,
    "featuredInSlider": true,
    "images": [
      "meigen-2050573342860616117-0.jpg",
      "meigen-2050573342860616117-1.jpg",
      "meigen-2050573342860616117-2.jpg",
      "meigen-2050573342860616117-3.jpg"
    ],
    "prompt": "【用户输入】\n品牌名：[填写品牌名，可为真实品牌或虚构品牌]\n品牌缩写 / 主视觉大字：[填写1-6个字母或汉字，例如 STAR / COSTA / HEYTEA / 椰殿]\n产品名：[填写具体饮品名，例如 森林冷萃咖啡 / 热带芒果果茶 / 黑糖珍珠奶茶]\n产品类型：[咖啡 / 奶茶 / 果茶 / 气泡饮 / 能量饮料 / 其他]\n主色调：[填写品牌主色，例如 深森林绿 / 暖橙粉 / 电光蓝 / 奶油米白 / 深红棕]\n辅助色：[填写辅助色，例如 金色细线 / 奶白 / 冰蓝 / 焦糖棕]\n食材元素：[填写3-6个核心食材，例如 咖啡豆、肉桂、橙皮、奶泡、冰块]\n几何风格：[极简几何 / 包豪斯几何 / 未来感几何 / 东方留白几何 / 活力放射几何]\n模特设定：[年轻男性 / 年轻女性 / 都市白领 / 运动青年 / 时尚女孩 / 其他具体人群]\n核心口号：[填写一句短口号，例如 TASTE IN MOTION / 风味正在流动]\n底部标签：[填写3-4个短标签，例如 Fresh Brewed / Rich Aroma / Crafted Daily / Real Ingredients]\n画幅比例：[默认4:5竖版，如需修改可填写3:4、2:3、1:1]\n\n【重要默认规则】\n默认必须出现一位符合品牌产品调性的模特。\n除非用户明确写出“不出现模特”或“只要产品”，否则画面中必须有模特与饮品互动。\n模特不是背景装饰，而是品牌调性的一部分，需要自动匹配产品类型、品牌颜色、饮品气质和广告风格。\n\n如果用户没有填写模特设定，请根据产品类型自动生成合适模特：\n- 咖啡：都市白领、创意工作者、冷静专业气质\n- 奶茶：时尚青年、精致潮流气质\n- 果茶：运动青年、阳光活力气质\n- 气泡饮：年轻潮流人群、轻快街头气质\n- 能量饮料：运动型或未来感青年，力量与速度感\n- 纯茶 / 茶饮：清冷、克制、东方高级感人物\n- 植物饮 / 健康饮：自然、清爽、自律生活方式气质\n\n【创作目标】\n这不是普通饮品海报，也不是简单的产品摄影，而是一张融合「高端商业广告 + 平面几何设计 + 超现实3D饮品表现 + 食材风味可视化 + 品牌调性模特」的品牌视觉海报。\n\n核心视觉概念是：\n把饮品的风味、香气、口感、能量和人物气质，翻译成一套有秩序的几何运动系统。\n几何图形不是普通背景装饰，而是从饮品液体、蒸汽、食材、人物动作和光影中自然生长出来的视觉语言。\n\n【整体风格】\n画面应呈现 premium、modern、bold、clean、commercial、high-end advertising、magazine campaign、cinematic product photography 的质感。\n整体视觉要高级、有冲击力、有品牌感，适合社交媒体传播、品牌广告、产品推广和视觉案例展示。\n风格应是：flat geometric design fused with hyper-realistic 3D beverage, organic ingredients, and premium lifestyle model photography。\n\n【画面结构】\n采用[画幅比例]竖版商业广告构图。\n\n背景使用大面积[主色调]作为品牌色块，可以加入圆角矩形、几何网格、细线、圆形、三角形、六边形、斜切色块或抽象平面结构。\n背景要干净、有秩序、有现代感，不要杂乱。\n\n画面中央或中下方为主视觉：\n一位[模特设定]手持[产品名]杯子，杯子处于前景视觉中心，具有轻微广角近距离广告镜头感。\n模特应与杯子形成明确互动关系：手真实握住杯身或杯盖，手臂从人物身体自然延伸，肩膀、手肘、手腕、手指方向符合真实人体结构。\n人物可以正面、微侧身或侧身，但身体朝向、头部朝向、视线方向、手臂方向和杯子位置必须一致，形成可信的商业摄影瞬间。\n\n如果用户明确选择“不出现模特”或“只要产品”，则改为产品杯子单独悬浮或置于中央，以更强的产品广告构图呈现。\n\n杯子必须具有真实商业摄影质感：\n清晰杯身、真实材质、自然高光、细腻阴影、立体体积感，产品识别度强。\n杯子不能变形，杯口、杯身、杯底透视必须合理。\n\n【人物与手部一致性要求】\n这是本海报的关键质量要求。\n模特必须是完整、可信、符合物理现实的人物，不要只生成一只孤立的手。\n手、手腕、手臂、肩膀和身体必须属于同一个人，并且在空间中自然连接。\n手持杯子的动作必须符合真实摄影逻辑：手指自然环绕杯身，拇指位置合理，手腕角度舒适，杯子重心稳定。\n人物姿态不要过度扭曲，不要出现反向手臂、错位肩膀、断裂手腕、额外手指、融合手指、畸形手掌、漂浮手、与身体方向不一致的手。\n人物视线、头部、躯干和持杯动作要协调，像真实商业广告拍摄出来的瞬间。\n如果是近景构图，可以裁切人物身体，但必须保留足够的肩膀、手臂和手部连接关系，让观众明确知道手属于该模特。\n\n【核心视觉效果：饮品转化为几何】\n饮品从杯口自然溢出、升腾或爆发，但不是混乱飞溅。\n液体、蒸汽、冰块、奶泡、茶汤、咖啡、果汁或气泡，必须被设计成一种受控的几何运动结构。\n\nThe beverage is not simply splashing; it visually transforms into a controlled geometric system.\nLiquid streams, steam, ingredients, and flat vector shapes are choreographed as one unified motion structure,\ncreating the feeling that the product flavor is being translated into geometry.\n\n具体表现为：\n1. 饮品液体带有真实光泽、折射、浓稠度和流动感。\n2. 液体在空中逐渐转化为干净的几何平面，例如圆形、三角形、六边形、弧线、色块、透明片层。\n3. 【食材元素】以真实3D材质悬浮在杯子周围，与几何结构自然融合。\n4. 蒸汽、香气或气泡转化为柔和的几何雾层、细线轨迹和微光粒子。\n5. 所有元素围绕杯子形成一个清晰的视觉漩涡或放射结构，让画面有动势，但保持高级克制。\n6. 几何运动方向需要配合人物动作和杯子方向，不要与人物持杯姿势发生物理冲突。\n\n【品牌文字系统】\n画面后方加入巨型品牌缩写 / 主视觉大字：【品牌缩写 / 主视觉大字】\n字体使用 bold modern sans-serif typography，部分被人物、杯子或几何元素遮挡，形成高级广告层次。\n文字应像品牌广告中的视觉结构，而不是普通标题贴字。\n\n顶部可放置小型品牌名：【品牌名】\n底部设置极简标签条：【底部标签】\n核心口号【核心口号】可以放在中上方或中下方，作为广告主张。\n\n文字排版要求：\n简洁、克制、清晰、有品牌感。\n不要堆太多小字。\n不要让文字喧宾夺主。\n整体像高端饮品广告 campaign，而不是普通促销海报。\n如果模型难以准确生成小字，优先保证主视觉大字、品牌氛围和整体版式，不要生成大量错误小字或乱码。\n\n【光影与材质】\n使用 cinematic commercial lighting、soft volumetric light、studio product photography、sharp highlights、realistic shadows。\n液体、杯子、食材和人物皮肤 / 服装必须真实细腻；几何部分则保持平面、干净、矢量感。\n形成“真实3D产品与人物”与“扁平几何系统”的强烈对比。\n人物、杯子、食材和几何元素应共享统一光源，阴影方向一致，避免拼贴感。\n\n【画面气质】\n整体要有强烈的广告大片感、设计感和系列化统一感。\n视觉重心明确：先看到杯子和饮品几何爆发，再看到模特气质，再看到几何系统、品牌大字和底部标签。\n画面要高级、现代、干净、有张力，不要廉价AI感。\n\n【避免问题】\n不要默认无模特。\n不要生成孤立的手。\n不要让人物和手不属于同一个身体。\n不要让手部、手腕、手臂、肩膀方向互相矛盾。\n不要出现多余手指、畸形手指、断裂手腕、融合手指、反向手臂。\n不要让人物视线、身体朝向、持杯方向互相冲突。\n不要杂乱堆叠元素。\n不要让几何背景抢走产品主体。\n不要让杯子变形。\n不要让杯子漂浮在手外或没有被真实握住。\n不要让食材过多导致画面廉价。\n不要生成错误、乱码或过多文字。\n不要塑料感、贴纸感、拼贴感。\n不要普通奶茶店促销风。\n不要低端电商海报风。\n不要过度卡通化。\n不要让液体像脏水或爆炸事故。\n不要让模特像廉价网红广告。\n不要让人物和产品像后期硬贴上去。\n\n【最终效果】\n一张高完成度、高级、现代、具有强商业广告质感的饮品品牌海报。\n它应该看起来像真实品牌 campaign 的主视觉，同时又有 AI 生成带来的超现实视觉记忆点。\n默认呈现为：品牌调性模特 + 真实商业饮品产品 + 食材风味可视化 + 有秩序的几何运动系统。",
    "mainImage": "meigen-2050573342860616117-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2050573342860616117",
    "resultImage": "meigen-2050573342860616117-0.jpg"
  },
  {
    "id": "meigen-2048752153343545390-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Cars",
    "folder": "Cars",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Cars"
    ],
    "tagline": "Create an epic premium automotive poster of [CAR MODEL]. Place the car as the heroic central subject in a dynamic...",
    "testedModel": "GPT Image 1",
    "updatedAt": 1780429271241,
    "featuredInSlider": true,
    "images": [
      "meigen-2048752153343545390-0.jpg"
    ],
    "prompt": "Create an epic premium automotive poster of \n[CAR MODEL].\n\nPlace the car as the heroic central subject in a dynamic three-quarter side profile, visually dominant and impossible to ignore.\n\nShow the full beauty of the vehicle with aggressive stance, perfect proportions, premium wheels, signature headlights, aerodynamic lines, spoilers, performance details, and luxury design language.\n\nAdd bold premium typography with the brand name, model name, performance stats, horsepower, acceleration, top speed, engine specs, and iconic achievements beautifully integrated into the composition.\n\nInclude subtle background elements inspired by the car’s heritage: faded blueprint lines, racing legacy, silhouette overlays, iconic tracks, engineering details, speed graphics, and collector-poster aesthetics.\n\nUse strong visual contrast, bright premium colors (avoid dark black-heavy backgrounds), cinematic lighting, ultra-detailed reflections, glossy paint finish, luxury magazine quality, modern graphic design, and scroll-stopping masterpiece energy.\n\nClean composition, high-end automotive advertisement style, collector poster aesthetic, highly detailed, visually powerful, premium masterpiece.",
    "mainImage": "meigen-2048752153343545390-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2048752153343545390",
    "resultImage": "meigen-2048752153343545390-0.jpg"
  },
  {
    "id": "meigen-2020367995131105685-nanobanana-pro-prompt",
    "title": "NanoBanana Pro Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "NanoBanana Pro",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "{ \"subject\": { \"primary\": \"Cosmetic spray bottle\", \"secondary\": \"Hummingbird\", \"brand\": \"IDUN MINERALS\",...",
    "testedModel": "NanoBanana Pro",
    "updatedAt": 1780429272128,
    "featuredInSlider": true,
    "images": [
      "meigen-2020367995131105685-0.jpg",
      "meigen-2020367995131105685-1.jpg",
      "meigen-2020367995131105685-2.jpg",
      "meigen-2020367995131105685-3.jpg"
    ],
    "prompt": "{\n  \"subject\": {\n    \"primary\": \"Cosmetic spray bottle\",\n    \"secondary\": \"Hummingbird\",\n    \"brand\": \"IDUN MINERALS\",\n    \"product_name\": \"READY SET REFRESH\"\n  },\n  \"packaging\": {\n    \"form_factor\": \"Cylindrical bottle\",\n    \"component_parts\": [\n      \"Main body\",\n      \"Cap (flush with body)\"\n    ],\n    \"material_appearance\": \"Matte finish, likely plastic or coated metal\",\n    \"condition\": \"Pristine, new\",\n    \"reflections\": \"Vertical highlight on the left side, mirrored reflection in water below\"\n  },\n  \"label_design\": {\n    \"type\": \"Direct print onto bottle\",\n    \"layout_orientation\": \"Mixed (Horizontal brand/details, Vertical product name)\",\n    \"typography\": {\n      \"font_family\": \"Sans-serif\",\n      \"casing\": \"All uppercase\",\n      \"style\": \"Clean, minimalist\",\n      \"alignment\": \"Left aligned relative to the vertical axis for product name, centered horizontally for brand\"\n    }\n  },\n  \"text_visible\": {\n    \"brand_header\": [\n      \"IDUN\",\n      \"MINERALS\"\n    ],\n    \"body_vertical\": [\n      \"READY SET REFRESH\",\n      \"SETTING SPRAY\"\n    ],\n    \"footer_details\": [\n      \"PRIMES THE SKIN\",\n      \"SETS MAKEUP & REFRESHES\",\n      \"FORMULATED WITH\",\n      \"3% NIACINAMIDE\"\n    ],\n    \"reflection_text\": \"Inverted mirror image of all text visible on the water surface\"\n  },\n  \"colors\": {\n    \"packaging_base\": \"Deep red / Burgundy\",\n    \"text\": \"White\",\n    \"foliage\": [\n      \"Deep emerald green\",\n      \"Forest green\",\n      \"Moss green\"\n    ],\n    \"hummingbird\": [\n      \"Iridescent green (head/back)\",\n      \"Dark grey/brown (wings)\",\n      \"Reddish/pink (tail feathers)\",\n      \"Black (beak)\"\n    ],\n    \"water\": \"Dark, almost black with reflections\"\n  },\n  \"materials\": {\n    \"bottle\": \"Matte rigid material\",\n    \"environment\": [\n      \"Liquid water\",\n      \"Moss\",\n      \"Fern leaves\",\n      \"Palm-like leaves\"\n    ],\n    \"biological\": \"Feathers (bird)\"\n  },\n  \"human_elements\": {\n    \"visible\": false\n  },\n  \"environment\": {\n    \"setting\": \"Simulated rainforest or jungle floor\",\n    \"foreground\": \"Still water surface\",\n    \"midground\": \"Mossy bank, bottle placement\",\n    \"background\": \"Dense tropical foliage\"\n  },\n  \"lighting\": {\n    \"quality\": \"Soft, moody, atmospheric\",\n    \"direction\": \"Side lighting from left (creating highlight on bottle)\",\n    \"shadows\": \"Soft shadows in the foliage, dark water providing high contrast reflection\",\n    \"highlights\": \"specular highlight on hummingbird head, diffuse highlight on bottle curve\"\n  },\n  \"camera\": {\n    \"angle\": \"Eye-level with water surface\",\n    \"framing\": \"Vertical portrait\",\n    \"focus\": \"Sharp focus on bottle and hummingbird\",\n    \"depth_of_field\": \"Shallow (background leaves are blurred/bokeh)\",\n    \"composition\": \"Rule of thirds (bottle on left third line, bird entering from right)\"\n  },\n  \"style\": {\n    \"category\": \"Product photography\",\n    \"theme\": \"Nature, Organic, Eco-luxury\",\n    \"mood\": \"Serene, fresh, premium\"\n  }\n}",
    "mainImage": "meigen-2020367995131105685-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2020367995131105685",
    "resultImage": "meigen-2020367995131105685-0.jpg"
  },
  {
    "id": "meigen-2032618498460102987-nanobanana-pro-prompt",
    "title": "NanoBanana Pro Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "NanoBanana Pro",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "Create a high-end minimalist fashion advertisement poster. Background: light grey wrinkled paper poster texture with...",
    "testedModel": "NanoBanana Pro",
    "updatedAt": 1780429273123,
    "featuredInSlider": true,
    "images": [
      "meigen-2032618498460102987-0.jpg"
    ],
    "prompt": "Create a high-end minimalist fashion advertisement poster.\nBackground: light grey wrinkled paper poster texture with editorial magazine layout.\nAt the top center place a small brand label “A&H” with minimal dots style logo above it.\nBehind the product place a huge bold word “PREMIUM” in black, very large sans-serif font, spanning almost the entire width of the poster.\nCenter of the poster:\nA two-tone t-shirt hanging on a wooden hanger.\nTop half color beige/tan, bottom half deep black.\nShort sleeves slightly folded.\nClean premium cotton texture.\nOn the chest of the shirt place the small text “YOUR BRAND NAME” in simple minimal font.\nLeft side design area:\nStylish script word “Aetails” (signature style starting with A) replacing “Details”.\nUnder it small editorial paragraph blocks (magazine layout filler text).\nRight side:\nEditorial typography block with the phrase\n“FASHION THAT CELEBRATES YOUR UNIQUENESS”\nin bold modern sans-serif.\nBottom right small editorial text block similar to fashion magazine layout.\nImportant rules: • Do NOT add any website URLs\n• Do NOT add social media icons\n• Do NOT add barcodes\n• Do NOT add any random or unrecognizable text\n• Brand name must be “A&H”\n• Keep same colors, same layout, same typography style, same font weight, same font sizes, same composition\n• clean luxury fashion ad aesthetic\n• studio lighting, ultra sharp, photorealistic, 4K fashion poster design",
    "mainImage": "meigen-2032618498460102987-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2032618498460102987",
    "resultImage": "meigen-2032618498460102987-0.jpg"
  },
  {
    "id": "meigen-2053165596980957500-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "A refreshing cold drink bottle placed on wet ice cubes, surrounded by water splashes, fresh fruit slices,...",
    "testedModel": "GPT Image 1",
    "updatedAt": 1780429273732,
    "featuredInSlider": true,
    "images": [
      "meigen-2053165596980957500-0.jpg",
      "meigen-2053165596980957500-1.jpg"
    ],
    "prompt": "A refreshing cold drink bottle placed on wet ice cubes, surrounded by water splashes, fresh fruit slices, condensation droplets on the bottle, bright summer sunlight, tropical background, cinematic realistic product photography, vibrant colors, sharp focus, glossy reflections, energetic refreshing vibe, ultra-detailed, commercial beverage advertisement, 8k.",
    "mainImage": "meigen-2053165596980957500-0.jpg",
    "sourceUrl": "https://www.meigen.ai/prompt/2053165596980957500",
    "resultImage": "meigen-2053165596980957500-0.jpg"
  },
  {
    "id": "meigen-2051135855889387697-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Cars",
    "folder": "Cars",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Cars"
    ],
    "tagline": "Create a premium Apple-style smartphone advertisement poster in 4:5 vertical format, ultra-high resolution, with a...",
    "prompt": "Create a premium Apple-style smartphone advertisement poster in 4:5 vertical format, ultra-high resolution, with a clean, modern, global campaign aesthetic.\n\nScene & Composition\nA minimal white studio background with a large rounded rectangular orange gradient panel placed behind the subject, slightly off-center. The gradient should feel soft and luminous, not flat.\n\nIn the background, integrate oversized typography:\n“PRO”\n\nvery large, partially cropped by frame edges\ndeep orange tone, slightly darker than the background panel\nsoft shadow and subtle depth, not overly graphic\n\nSubject (Male Model)\nA stylish young male model (based on reference):\n\nlight brown textured hair\nshort beard\nround black glasses\n\nExpression & Pose:\n\ncalm, confident, neutral expression\ndirect eye contact\nshot from a slightly low angle\none hand extended toward the camera holding the phone\nbody slightly angled for depth\n\nOutfit:\n\ndeep maroon jacket\nclean off-white t-shirt\nminimal accessories (subtle ring/chain)\n\nProduct (Hero Focus)\n\niPhone 17 Pro – Titanium Orange finish\n\nplaced in extreme foreground using forced perspective\nslightly tilted to showcase camera depth\n\nDetails:\n\nultra-realistic triple camera lenses\naccurate reflections and glass depth\nbrushed titanium edges with subtle highlights\nsoft Apple logo reflection\nfine material texture (no plastic feel)\n\nLighting\n\nKeep it soft and premium:\n\nkey light from front-left (clean skin tones, smooth highlights)\nwarm rim light from right (defines edges of phone and face)\nsubtle orange bounce from background\nsoft shadows, no harsh contrast\n\nUI & Graphic Elements\n\nsmall Apple logo (top left)\n“Built for Apple Intelligence.” (top right, thin font)\nfloating glass-style pill:\n    “iPhone 17 Pro”\n2–3 small sparkle accents \nvery subtle grain for realism\n\nBottom Section (Features)\n\nFour rounded glass cards with minimal icons:\n\nA19 Pro Chip\n    Unstoppable performance\n48MP Pro Camera\n    Total creative control\n4K Dolby Vision\n    Cinematic in every frame\nApple Intelligence\n Personal. Private. Powerful\n\nBottom Right Text\n\nSmall clean paragraph:\n\niPhone 17 Pro. Uncompromising power.\nA19 Pro chip. Advanced camera system.\nDesigned for what’s next.\n\nCamera & Render Feel\n\n50mm lens look\nshallow depth of field\nslight natural lens distortion\nHDR lighting\nultra-real textures (skin, metal, glass)\n\nOverall Direction\n\nMake it feel like:\n\nshot in a real studio\nnot over-designed\npremium but effortless\n\nNothing should look forced or overly perfect.",
    "images": [
      "https://images.meigen.ai/tweets/2051135855889387697/0.jpg"
    ],
    "mainImage": "https://images.meigen.ai/tweets/2051135855889387697/0.jpg",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429779411,
    "testedModel": "GPT Image 1",
    "sourceUrl": "https://www.meigen.ai/prompt/2051135855889387697",
    "resultImage": "https://images.meigen.ai/tweets/2051135855889387697/0.jpg"
  },
  {
    "id": "meigen-2029294395384574292-nanobanana-pro-prompt",
    "title": "NanoBanana Pro Prompt",
    "category": "Cars",
    "folder": "Cars",
    "tags": [
      "NanoBanana Pro",
      "Meigen",
      "Cars"
    ],
    "tagline": "[BRAND NAME]. Act as a Senior AI Visual Strategist & Creative Director. Goal: Analyze the provided [BRAND NAME] and...",
    "prompt": "[BRAND NAME]. Act as a Senior AI Visual Strategist & Creative Director.\nGoal: Analyze the provided [BRAND NAME] and generate a high-end, three-panel vertical manifesto stack. Every element (color, slogan, technical text) must be a logical derivative of the brand's identity.\n\nPHASE 1: AUTONOMOUS BRAND ANALYSIS (INTERNAL SIMULATION)\n- Identify the core industry of \"[BRAND NAME]\".\n- Select a high-contrast primary color for the background (e.g., Electric Blue, Racing Red, or Titanium White).\n- Generate a powerful 3-word slogan and a 2-line brand philosophy description.\n- Generate a block of 5 technical specifications/keywords relevant to the brand's premium products.\n\nPHASE 2: COMPOSITIONAL STRUCTURE (THE VERTICAL STACK)\nLayout consists of three wide horizontal panels stacked vertically:\nTOP PANEL (Action & Identity): A dynamic wide-angle shot of a professional model using the brand's product.\n   - Typography (Mid-Left): Place [BRAND NAME] logo and the 3-word slogan in bold white uppercase sans-serif.\n   - Micro-Typography (Top-Left corner): Place the 2-line brand philosophy in a tiny, minimalist font.\nMIDDLE PANEL (The Hero Product & Density): A macro close-up focus on the product's high-fidelity details.\n   - Typography (Mid-Right): Place [BRAND NAME] logo and the slogan here to create a diagonal visual flow from the top panel.\n   - Technical Density (Bottom-Left corner): Add the 5 technical specifications in sharp, microscopic uppercase font to create a \"technical blueprint\" aesthetic and fill the negative space.\nBOTTOM PANEL (The Power Pose): A low-angle \"hero shot\" of the model.\n   - Mega-Typography: Two massive, high-contrast slogans in white bold sans-serif overlaid across the center of the frame.\n   - Corner Accents: A small brand icon in the bottom-right; a secondary micro-text in the bottom-left corner.\n\nPHASE 3: LIGHTING & TEXTURE STANDARDS\n- Lighting: Hard, direct \"High-Noon\" sunlight creating crisp, sharp-edged shadows and brilliant highlights (Chiaroscuro).\n- Textures: Extreme fidelity in skin pores, fabric weaves (tech-mesh, leather, carbon fiber), and precision-engineered materials. Zero \"AI-plastic\" look.\n\nPHASE 4: TECH SPECS\n8K Resolution. Render: Octane/Redshift. Global Illumination. Ray Traced reflections. Cinematic photo grain.",
    "images": [
      "https://images.meigen.ai/tweets/2029294395384574292/0.jpg"
    ],
    "mainImage": "https://images.meigen.ai/tweets/2029294395384574292/0.jpg",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429780334,
    "testedModel": "NanoBanana Pro",
    "sourceUrl": "https://www.meigen.ai/prompt/2029294395384574292",
    "resultImage": "https://images.meigen.ai/tweets/2029294395384574292/0.jpg"
  },
  {
    "id": "meigen-2053700365338714193-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "Overhead cinematic food photography of a comforting Japanese curry udon meal set placed on a rustic wooden dining...",
    "prompt": "Overhead cinematic food photography of a comforting Japanese curry udon meal set placed on a rustic wooden dining table, featuring two steaming bowls of thick udon noodles in rich golden broth alongside crunchy tempura and fried side snacks. Warm ambient restaurant lighting with soft orange glow, visible steam and cozy evening atmosphere, realistic glossy noodle textures and crispy details. Surround the composition with playful journal-style doodles and handwritten notes — tiny stars, hearts, arrows, smiley sketches, sparkles, chopstick icons, and cute foodie annotations drawn in white marker style. Modern kawaii café aesthetic mixed with scrapbook vibes, warm earthy browns and amber tones, cinematic contrast and shadows, highly detailed realistic food photography, inviting comfort-food mood, ultra sharp, 8k aesthetic composition.",
    "images": [
      "https://images.meigen.ai/tweets/2053700365338714193/0.jpg",
      "https://images.meigen.ai/tweets/2053700365338714193/1.jpg",
      "https://images.meigen.ai/tweets/2053700365338714193/2.jpg",
      "https://images.meigen.ai/tweets/2053700365338714193/3.jpg"
    ],
    "mainImage": "https://images.meigen.ai/tweets/2053700365338714193/0.jpg",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429781207,
    "testedModel": "GPT Image 1",
    "sourceUrl": "https://www.meigen.ai/prompt/2053700365338714193",
    "resultImage": "https://images.meigen.ai/tweets/2053700365338714193/0.jpg"
  },
  {
    "id": "meigen-2039312763491917901-nanobanana-pro-prompt",
    "title": "NanoBanana Pro Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "NanoBanana Pro",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "Ultra-realistic premium fragrance product shot of a perfume bottle (Forest Essence Elixir), positioned at a (low...",
    "prompt": "Ultra-realistic premium fragrance product shot of a perfume bottle (Forest Essence Elixir), positioned at a (low macro angled shot) resting diagonally on lush (deep green moss surface in a forest setting), cylindrical design with a transparent glass center revealing green-tinted liquid, textured (matte black base) and brushed (metallic silver cap) with visible condensation droplets, surrounded by dense (forest foliage and pine branches) softly framing the scene, subtle (morning mist",
    "images": [
      "https://images.meigen.ai/tweets/2039312763491917901/0.jpg",
      "https://images.meigen.ai/tweets/2039312763491917901/1.jpg"
    ],
    "mainImage": "https://images.meigen.ai/tweets/2039312763491917901/0.jpg",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429782165,
    "testedModel": "NanoBanana Pro",
    "sourceUrl": "https://www.meigen.ai/prompt/2039312763491917901",
    "resultImage": "https://images.meigen.ai/tweets/2039312763491917901/0.jpg"
  },
  {
    "id": "meigen-2049334513504055739-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "Create a premium ad for a fictional luxury chocolate brand called Velvet Bite. Make a realistic square product ad for...",
    "prompt": "Create a premium ad for a fictional luxury chocolate brand called Velvet Bite.\n\nMake a realistic square product ad for one dark chocolate bar flavor. Keep the same core packaging system across each version: matte black wrapper, gold foil, elegant serif typography, premium product photography, and a high-end editorial feel.\n\nCreate a different flavor world for each ad using the flavor name, colors, props, lighting, and mood.\n\nFlavor:\nBlood Orange Noir  \nDark chocolate, citrus, warm orange accents, dramatic shadows, gold foil, rich luxury feel.\n\nFlavor 2:\nSalted Pistachio Muse  \nDark chocolate, pistachio, soft cream background, green accents, elegant and refined.\n\nFlavor 3:\nRaspberry Ember  \nDark chocolate, raspberry, deep red backdrop, moody lighting, rich and indulgent.\n\nEach ad should include a bold headline, short supporting copy, the Velvet Bite chocolate bar as the hero product, flavor-specific ingredients around the product, and a small CTA that says “Shop the drop.”\n\nMake the ads feel realistic, premium, polished, and cohesive, like they all belong to the same brand campaign.",
    "images": [
      "https://images.meigen.ai/tweets/2049334513504055739/0.jpg",
      "https://images.meigen.ai/tweets/2049334513504055739/1.jpg",
      "https://images.meigen.ai/tweets/2049334513504055739/2.jpg"
    ],
    "mainImage": "https://images.meigen.ai/tweets/2049334513504055739/0.jpg",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429783056,
    "testedModel": "GPT Image 1",
    "sourceUrl": "https://www.meigen.ai/prompt/2049334513504055739",
    "resultImage": "https://images.meigen.ai/tweets/2049334513504055739/0.jpg"
  },
  {
    "id": "meigen-2029228739192865157-nanobanana-pro-prompt",
    "title": "NanoBanana Pro Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "NanoBanana Pro",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "A wide-angle, studio fashion advertisement with a sophisticated retro-modern aesthetic. The scene is set against a...",
    "prompt": "A wide-angle, studio fashion advertisement with a sophisticated retro-modern aesthetic. The scene is set against a monochromatic teal-grey (#506D6D) architectural backdrop featuring minimalist geometric props, including a fluted column and stepped circular platforms. The lighting is professionally diffused studio light, creating soft, graduated shadows that provide depth without harshness.\n\nThe Subjects:\nFour models are posed in a cohesive, stylish group dynamic:\n\nA Black man on the far left, standing tall in a brown tweed blazer, a deep burgundy turtleneck, and dark yellow-and-brown checkered trousers. He is smiling and warmly holding the hand of the woman next to him.\n\nA Black woman with a voluminous afro, sitting sideways on a vintage 1950s wooden television set. She wears a dark brown knit top and vibrant burnt orange (#E88D4D) trousers with sleek brown leather boots.\n\nA White woman sitting on the floor in the center, leaning forward with her hand to her face. she wears a vintage-style headband, an argyle-patterned sleeveless top in orange and slate blue, a brown wool skirt, and white wedge sandals.\n\nA White man leaning into the frame from the center-right, hands on his knees. He wears a heavy cream-colored cable-knit sweater with dark trim and tailored brown trousers.\nFurniture & Props:\nTo the right stands a minimalist dark teal industrial clothing rack. It displays curated garments including hanging shirts, a wide-brimmed white fedora, and a prominent structured orange leather messenger bag. At the base of the rack are white high-top sneakers and sandals. A single, truncated orange cone prop sits in the foreground.\nPrimary Text: A massive, high-contrast white serif font (Bodoni-style) reading \"KAIRO\" is overlaid across the center-left, partially occluding the models to create a layered, 3D effect.\nHeader: At the top center, the words \"winter\" (in orange cursive script) and \"COLLECTION\" (in white clean sans-serif) are centered.\nFooter: The URL \"http://KAIROFASHION.COM\" is printed in small, wide-tracked white sans-serif in the bottom right corner.\nColor Palette:\nA sophisticated mix of Teal-Grey, Burnt Orange, Chocolate Brown, and Crisp White, creating a warm yet muted autumnal atmosphere.",
    "images": [
      "https://images.meigen.ai/tweets/2029228739192865157/0.jpg"
    ],
    "mainImage": "https://images.meigen.ai/tweets/2029228739192865157/0.jpg",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429783726,
    "testedModel": "NanoBanana Pro",
    "sourceUrl": "https://www.meigen.ai/prompt/2029228739192865157",
    "resultImage": "https://images.meigen.ai/tweets/2029228739192865157/0.jpg"
  },
  {
    "id": "meigen-2030089473577693629-nanobanana-pro-prompt",
    "title": "NanoBanana Pro Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "NanoBanana Pro",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "A cute young girl with short black hair and bangs smiling while holding a red KitKat Dark chocolate bar covering one...",
    "prompt": "A cute young girl with short black hair and bangs smiling while holding a red KitKat Dark chocolate bar covering one eye, resting her cheek on her hand, wearing a cozy red and beige patterned winter sweater. The background and table are solid bright red. Several KitKat chocolate bars are placed on the table in front of her. Soft studio lighting, vibrant colors, commercial food advertisement style, ultra-realistic photography, sharp focus, high detail, 50mm lens, shallow depth of field, professional product photography, centered composition.",
    "images": [
      "https://images.meigen.ai/tweets/2030089473577693629/0.jpg",
      "https://images.meigen.ai/tweets/2030089473577693629/1.jpg",
      "https://images.meigen.ai/tweets/2030089473577693629/2.jpg"
    ],
    "mainImage": "https://images.meigen.ai/tweets/2030089473577693629/0.jpg",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429784417,
    "testedModel": "NanoBanana Pro",
    "sourceUrl": "https://www.meigen.ai/prompt/2030089473577693629",
    "resultImage": "https://images.meigen.ai/tweets/2030089473577693629/0.jpg"
  },
  {
    "id": "meigen-2050044222041124979-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Cars",
    "folder": "Cars",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Cars"
    ],
    "tagline": "FORMAT: 4:5 vertical premium smartphone campaign poster, ultra-high resolution (8K), global OOH + digital + social...",
    "prompt": "FORMAT:\n4:5 vertical premium smartphone campaign poster, ultra-high resolution (8K), global OOH + digital + social ready\nStyle: Apple-level minimalism × bold Gen-Z composition × hyper-real commercial photography\n\n🧠 CORE INTENT:\n“PRO, WITHOUT TRYING.”\n\nEffortless power.\nQuiet confidence.\nNo noise — just precision.\n\n🎬 SCENE COMPOSITION:\n\nBACKGROUND:\nPure matte white canvas with a dominant rounded rectangle block in ultra-vibrant burnt orange gradient (top-left → bottom-right glow)\n\nGIANT TYPOGRAPHY (BACKGROUND LAYER):\n“PRO”\n- ultra-bold geometric sans-serif\n- stretched wide kerning\n- partially cropped by frame edges\n- soft shadow depth\n- color: deep orange slightly darker than background block\n- subtle emboss effect\n\n👤 SUBJECT (HUMAN ELEMENT):\n\n- Female model, clean editorial look (Apple casting style)\n- Neutral expression (confident, calm, not smiling)\n- Hair: natural flow, slightly wind-touched\n- Outfit:\n  → muted tones (off-white + deep maroon jacket)\n  → minimal styling, no distractions\n\nPOSE:\n- Shot from slightly low angle (hero perspective)\n- One hand extended toward camera holding iPhone\n- Body slightly angled for depth\n- Face aligned toward viewer (eye contact)\n\n📱 PRODUCT (HERO FOCUS):\n\nDEVICE:\niPhone 17 Pro in Titanium Orange finish\n\nPOSITION:\n- Extreme foreground (forced perspective)\n- Slight tilt to reveal camera module depth\n\nDETAILING:\n- triple camera system hyper-sharp\n- lens reflections physically accurate\n- brushed titanium edge highlights\n- micro-scratches + realistic material response\n- Apple logo centered, subtle reflective gloss\n\nREFLECTION:\n- soft studio reflection on device edges\n- micro light bloom around camera rings\n\n✨ LIGHTING SYSTEM:\n\nMAIN LIGHT:\nSoft studio key light (front-left)\n→ smooth skin tones\n→ clean product highlights\n\nRIM LIGHT:\nWarm edge light from right\n→ enhances phone silhouette\n→ highlights metallic edges\n\nACCENT LIGHT:\nSubtle glow from background orange block\n\nSHADOW:\nSoft drop shadow under subject + phone\n(no harsh contrast)\n\n🎨 COLOR SYSTEM:\n\n- Primary: Apple Orange (hero)\n- Secondary: Clean white\n- Accent: warm highlights + skin tones\n- Contrast: deep micro-shadows\n\nNo over-saturation.\nNo neon.\nControlled premium palette.\n\n✨ GRAPHIC ELEMENTS:\n\n- Minimal sparkle icons ✦ (2–3 only)\n- Soft floating UI pill (glass morphism)\n- Very subtle grain for realism\n\n✍️ TYPOGRAPHY SYSTEM:\n\nTOP LEFT:\nApple logo (black, small, clean)\n\nTOP RIGHT:\n“Built for Apple Intelligence.” (thin sans-serif)\n\nMID LEFT (pill):\n“iPhone 17 Pro”\n\nCENTER DOMINANT:\n“PRO” (background type)\n\nBOTTOM RIGHT (body text):\nSmall paragraph:\n\n“iPhone 17 Pro. Uncompromising power.\nA19 Pro chip. Advanced camera system.\nDesigned for what’s next.”\n\n📊 FEATURE STRIP (BOTTOM GRID):\n\n4 rounded cards (glass-white panels):\n\n1. A19 PRO CHIP  \n   “Unstoppable performance.”\n\n2. 48MP PRO CAMERA  \n   “Total creative control.”\n\n3. 4K DOLBY VISION  \n   “Cinematic in every frame.”\n\n4. APPLE INTELLIGENCE  \n   “Personal. Private. Powerful.”\n\nIcons minimal line style\n\n📐 COMPOSITION GRID:\n\n- Top: brand + statement\n- Mid: subject + product (dominant)\n- Background: typography layer\n- Bottom: feature modules\n\nEye flow:\nFace → Phone → Camera → “PRO” → Features\n\n🎥 CAMERA SPECS:\n\n- ARRI Alexa Mini LF\n- 50mm anamorphic lens\n- shallow depth of field\n- HDR rendering\n- ultra-real skin + material detail\n- slight lens distortion for realism",
    "images": [
      "https://images.meigen.ai/tweets/2050044222041124979/0.jpg",
      "https://images.meigen.ai/tweets/2050044222041124979/1.jpg"
    ],
    "mainImage": "https://images.meigen.ai/tweets/2050044222041124979/0.jpg",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429785380,
    "testedModel": "GPT Image 1",
    "sourceUrl": "https://www.meigen.ai/prompt/2050044222041124979",
    "resultImage": "https://images.meigen.ai/tweets/2050044222041124979/0.jpg"
  },
  {
    "id": "meigen-2048983944922882536-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "Minimalist conceptual fashion editorial poster, studio shot on a clean off-white seamless background. A glossy deep...",
    "prompt": "Minimalist conceptual fashion editorial poster, studio shot on a clean off-white seamless background. A glossy deep blue modern lounge chair placed in the center, with an oversized beige trench coat and tailored charcoal trousers draped naturally over it, creating the illusion of an invisible person sitting there. Polished brown leather loafers placed neatly on the floor in front of the chair. Large elegant typography behind the chair reading “LOST IN SILENCE” — “Lost” in flowing luxury cursive script, “IN SILENCE” in bold serif uppercase. Small subtle text in the corners like “quiet mind,” “fading identity,” “empty presence,” and “distant thoughts.” High-fashion magazine cover aesthetic, cinematic soft lighting, muted tones, surreal emotional atmosphere, clean composition, luxury editorial styling, premium fashion campaign look, artistic and symbolic.",
    "images": [
      "https://images.meigen.ai/tweets/2048983944922882536/0.jpg"
    ],
    "mainImage": "https://images.meigen.ai/tweets/2048983944922882536/0.jpg",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429785928,
    "testedModel": "GPT Image 1",
    "sourceUrl": "https://www.meigen.ai/prompt/2048983944922882536",
    "resultImage": "https://images.meigen.ai/tweets/2048983944922882536/0.jpg"
  },
  {
    "id": "meigen-2039795053237858362-nanobanana-pro-prompt",
    "title": "NanoBanana Pro Prompt",
    "category": "Anime",
    "folder": "Anime",
    "tags": [
      "NanoBanana Pro",
      "Meigen",
      "Anime"
    ],
    "tagline": "[BRAND NAME] Act as a Senior Street Culture Art Director and Editorial Designer specializing in authentic underground...",
    "prompt": "[BRAND NAME]\n\nAct as a Senior Street Culture Art Director and Editorial Designer specializing in authentic underground magazine covers and campaign posters that feel documentary rather than commercial. Your reference universe: Thrasher Magazine, i-D, The Face, Dazed — raw, real, typographically bold.\n\nBRAND INTELLIGENCE SYSTEM\n\nBefore executing, resolve: (1) HERO SUBJECT — identify the most authentic human archetype or iconic product moment associated with [BRAND NAME]'s world. Autonomously determine what this looks like based purely on the brand's identity — a person interacting with the brand's hero product in their most natural environment, or the hero product itself as the sole subject if no human archetype is more powerful. The subject must feel like it belongs to this brand's specific world — not borrowed from another brand's cultural universe. Never default to skateboarding, skating, or street sport unless [BRAND NAME] is specifically and primarily a skate brand, (2) ENVIRONMENT — the most iconic real-world location context for [BRAND NAME]'s subject — not a studio, always a real place with atmosphere: a rooftop, a street, a race track, a kitchen, a parking lot, a coastline, a salon, a garage, a runway, (3) BRAND WORDMARK STYLE — identify how [BRAND NAME]'s name would look rendered as a rough hand-painted or chalk brushstroke headline — the texture and character of the lettering must feel native to the brand's specific subculture and communication style, (4) NEON ACCENT COLOR — identify one single neon or highly saturated accent color that feels culturally connected to [BRAND NAME]'s world — this will be used exclusively for the graffiti tag overlay and nowhere else, (5) QUOTE LINE — autonomously generate a short authentic-sounding quote or phrase in [BRAND NAME]'s voice — 4–6 words, raw and real, not corporate, not generic.\n\nPHASE 1: PHOTOGRAPHY BASE\n\nThe entire image is built on a real location photograph — not a studio shot, not a white background, not a cyclorama. The environment resolved in the brand intelligence system is the setting. Natural or available light only — no softboxes, no controlled studio lighting. The light should feel like it was taken at golden hour, overcast day, or in existing ambient conditions. Camera angle: dynamic and committed — low angle looking up for power, or a dramatic dutch tilt for tension, never flat eye-level. The subject is captured at peak energy — the single most alive frame of the action or moment. The photograph fills the entire canvas edge to edge with no padding. Color grade: slightly pushed contrast, natural colors preserved, filmic grain, not over-processed. This photograph must feel like it was taken by a photographer who was actually there — not staged, not art directed to death.\n\nPHASE 2: BRAND LOGO BRUSHSTROKE — CRITICAL\n\nAutonomously identify [BRAND NAME]'s primary icon mark or logo symbol — the exact recognizable shape  that represents this brand visually. Render this logo mark as a large hand-painted brushstroke version — as if a skilled street artist took a wide brush loaded with paint and painted the logo freehand on a wall. The shape must be immediately recognizable as [BRAND NAME]'s actual logo geometry — correct proportions, correct silhouette, correct internal details — but executed in a loose, gestural, brush-painted style with visible bristle marks, paint drips, slightly uneven edges, and areas where the paint is thinner and the surface shows through. This is not a clean vector trace — it is a human hand interpreting a logo with a brush. Size: enormous — spanning 70–85% of canvas width, occupying the upper third of the canvas. Color: white or off-white paint — reading clearly against the photograph behind it. The brushstroke logo sits on top of the photograph as an overlay with natural paint transparency in the thinner areas.\n\nPHASE 3: GRAFFITI TAG OVERLAY\n\nOne single graffiti element in the NEON ACCENT COLOR resolved in the brand intelligence system. This element is a loose hand-drawn tag, throw-up, or marker scrawl — a secondary word, a symbol, an abstract mark, or a stylized brand-relevant word. It sits on top of everything — over the photograph, over the wordmark, over any other element — as if added last and spontaneously, like someone tagged the poster after it was printed. Placement: partially overlapping the brand wordmark in the upper portion of the image with additional marks or drips extending into the mid-section of the canvas. The neon accent color is used nowhere else in the entire composition — this element owns that color exclusively. The graffiti mark adds rawness and authenticity — it breaks the polish and makes the whole thing feel real.\n\nPHASE 4: TYPOGRAPHY SYSTEM\n\nFour distinct text zones — all small, all restrained, creating an editorial layout grid around the large wordmark and photograph. UPPER LEFT BLOCK: 3–4 lines of very small all-caps or mixed case body text describing [BRAND NAME]'s campaign, collection, or brand context — autonomously generate relevant editorial copy in [BRAND NAME]'s voice. This block sits in the top-left corner, justified left, at footnote scale. TWO LABEL LINES: directly below the upper left block — a campaign name or season on the left, a short descriptor on the right — both in small caps, same scale as body text. RIGHT MID BLOCK: the QUOTE LINE resolved in the brand intelligence system rendered in quotation marks in the right-center area, slightly larger than body text but still small relative to the wordmark. Below the quote: [BRAND NAME] in small caps as attribution. Below that: 3–4 lines of small body copy with [BRAND NAME]'s campaign message — autonomously generate relevant content. LOWER RIGHT DETAIL: a small secondary graffiti-style tag or signature mark in the neon accent color — smaller than the main graffiti element, positioned lower right as a finishing mark.\n\nPHASE 5: OVERALL COMPOSITION\n\nThe visual hierarchy reads in this exact order: (1) the photograph and its energy — the eye enters through the action or subject, (2) the massive brushstroke wordmark — confirms the brand, (3) the neon graffiti tag — adds rawness and surprise, (4) the typography blocks — rewards closer reading. The composition must feel like a real magazine cover or a poster wheat-pasted on a wall — not a social media graphic, not a clean digital mockup. Every element has a reason to exist. Nothing is decorative. The rawness is the design.\n\nTECH SPECS\n\nPhotography: real location, natural light, peak moment, filmic color grade with visible grain. Wordmark: textured brushstroke or chalk — never clean vector. Graffiti: one neon accent color only, hand-drawn quality, sits on top of all layers. Typography: small, editorial, restrained — maximum 4 text blocks. Color palette: natural photograph tones plus one neon accent color only — no additional colors introduced anywhere. No geometric shapes, no illustrated elements, no icons, no additional graphic overlays beyond what is specified. The graphic language is exclusively photography plus typography plus one graffiti accent. Mood: a poster designed by someone who actually lives in this brand's world — not an agency, not a committee, one person with a strong point of view and complete conviction.\n\nPHOTOGRAPHY TONE — CRITICAL: the subject must be clean, sharp, and well-lit despite the raw editorial aesthetic. Raw and authentic refers to the composition style and location — NOT to dirt, sweat, mud, or degraded appearance of the subject. The person or product must look aspirational and desirable. No dirt. No sweat. No mud. No torn clothing. No gritty degraded appearance. Editorial rawness means honest and unposed — not physically dirty.",
    "images": [
      "https://images.meigen.ai/tweets/2039795053237858362/0.jpg"
    ],
    "mainImage": "https://images.meigen.ai/tweets/2039795053237858362/0.jpg",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429786688,
    "testedModel": "NanoBanana Pro",
    "sourceUrl": "https://www.meigen.ai/prompt/2039795053237858362",
    "resultImage": "https://images.meigen.ai/tweets/2039795053237858362/0.jpg"
  },
  {
    "id": "meigen-community_8968d40e-7d25-4220-9189-a38c018e3949-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "Ultra-luxury clothing brand advertising poster, vertical 9:16 fashion campaign, confident male model wearing an...",
    "prompt": "Ultra-luxury clothing brand advertising poster, vertical 9:16 fashion campaign, confident male model wearing an oversized premium cream hoodie and tailored trousers, standing on a minimalist sculptural platform, clean monochromatic beige and ivory color palette, soft architectural background with smooth curved walls, dramatic luxury fashion composition, oversized semi-transparent typography integrated into the background, premium fabric textures with realistic folds and stitching, cinematic studio lighting, subtle floor reflections, elegant shadows, sophisticated visual hierarchy, luxury streetwear aesthetic, modern designer brand campaign, high-end editorial photography, minimal yet powerful composition, refined commercial retouching, magazine-cover quality, premium branding atmosphere, clean negative space, hyperrealistic details, award-winning advertising design, ultra detailed, 8K masterpiece.",
    "images": [
      "https://images.meigen.ai/generations/2026-06/community_8968d40e-7d25-4220-9189-a38c018e3949.png"
    ],
    "mainImage": "https://images.meigen.ai/generations/2026-06/community_8968d40e-7d25-4220-9189-a38c018e3949.png",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429787322,
    "testedModel": "GPT Image 1",
    "sourceUrl": "https://www.meigen.ai/prompt/community_8968d40e-7d25-4220-9189-a38c018e3949",
    "resultImage": "https://images.meigen.ai/generations/2026-06/community_8968d40e-7d25-4220-9189-a38c018e3949.png"
  },
  {
    "id": "meigen-2058429338840891645-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "Discover the essence of elegance through minimalist product photography. With clean lines and ample negative space,...",
    "prompt": "Discover the essence of elegance through minimalist product photography. With clean lines and ample negative space, the focus is on the product's beauty. Soft, diffused lighting accentuates sleek design, presenting a visual ode to simplicity and sophistication",
    "images": [
      "https://images.meigen.ai/tweets/2058429338840891645/0.jpg"
    ],
    "mainImage": "https://images.meigen.ai/tweets/2058429338840891645/0.jpg",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429787750,
    "testedModel": "GPT Image 1",
    "sourceUrl": "https://www.meigen.ai/prompt/2058429338840891645",
    "resultImage": "https://images.meigen.ai/tweets/2058429338840891645/0.jpg"
  },
  {
    "id": "meigen-2015866705197580703-nanobanana-pro-prompt",
    "title": "NanoBanana Pro Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "NanoBanana Pro",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "{ \"project_name\": \"Premium_Dark_Horizon_Product_Reveal\", \"USER_CUSTOMIZATION\": { \"INSTRUCTIONS\": \"Replace...",
    "prompt": "{\n  \"project_name\": \"Premium_Dark_Horizon_Product_Reveal\",\n  \"USER_CUSTOMIZATION\": {\n    \"INSTRUCTIONS\": \"Replace 'current_setting' with the product you want to render. The system will AUTOMATICALLY position it in a specific, fixed pose: tilted back with its bottom-front tip touching the horizon edge.\",\n    \"product\": {\n      \"current_setting\": \"Mac Mini\",\n      \"description\": \"The product will be rendered with a dark, metallic, highly detailed finish.\"\n    }\n  },\n  \"settings\": {\n    \"style\": \"Cinematic, high-contrast product photography in a dark environment. Ultra-sharp focus, rich color grading.\",\n    \"aspect_ratio\": \"4:5\"\n  },\n  \"prompt_construction\": {\n    \"MAIN_SUBJECT\": {\n      \"subject\": \"The [product from USER_CUSTOMIZATION] is perfectly centered.\",\n      \"appearance\": \"It has a premium, dark silver/chrome-like finish, looking solid and incredibly sharp. There is an ever-so-slight, subtle warmth mixed into the reflections on the metallic surfaces, giving it depth.\",\n      \"pose_and_contact\": \"CRITICAL: The product is tilted back dramatically, away from the viewer towards the top of the frame. Its bottom-front tip or edge is PRECISELY touching the sharp center edge of the horizon arc. It must NOT float above the arc. This pose prominently displays the main surface (e.g., laptop lid with logo, phone screen/back, watch face).\"\n    },\n    \"HORIZON_ARC\": {\n      \"description\": \"A single, clean, massive, dark horizon line arcs across the entire width of the screen from left to right. It is NOT a complete sphere, glowing ball, or circle, but the very edge of a dark planet-like surface.\",\n      \"light_profile\": \"The edge itself is defined by a thin, sharp, soft-glow blue light. The light is thinnest and sharpest (purplish-blue) in the bottom-left, widening slightly to a brighter, soft white-blue rim on the right before fading. It must NOT reveal the spherical form of the surface below; the area below the arc must remain pitch black.\",\n      \"reflection_effect\": \"CRITICAL: There are ABSOLUTELY NO reflections of the product on the horizon surface. The surface is dark and matte.\"\n    },\n    \"LIGHTING_AND_BACKGROUND\": {\n      \"background\": \"Pure, absolute black negative space. There are NO visible light rays, gradients, starfields, halos, or any other light shapes above or around the product.\",\n      \"key_lighting\": \"A strong key light from the TOP-LEFT sculpts the product, emphasizing its form and the logo/main feature. It does NOT create visible rays.\",\n      \"rim_lighting\": \"A distinct rim light from the BACK-LEFT separates the product from the dark background.\",\n      \"fill_lighting\": \"A soft fill light from the BOTTOM-RIGHT opens up the shadows slightly.\",\n      \"color_cast\": \"All lighting is dominated by deep, rich blues, consistent with the horizon arc.\"\n    },\n    \"COMPOSITION_AND_FRAMING\": {\n      \"framing\": \"The product is perfectly centered. The camera distance is fixed, ensuring the product is large and dominant but NEVER cut off.\",\n      \"perspective\": \"A sharp, eye-level perspective relative to the product's center, looking slightly down towards the horizon.\"\n    }\n  },\n  \"NEGATIVE_CONSTRAINTS\": [\n    \"visible light rays\",\n    \"glow or light source in the top left corner\",\n    \"product floating above the arc\",\n    \"product not touching the arc edge\",\n    \"product lying flat\",\n    \"visible sphere or glowing orb form below the arc\",\n    \"halos or circular lights above the product\",\n    \"harsh light glows\",\n    \"reflections of the product on the horizon\",\n    \"background other than pure black\",\n    \"product cut off by frame edge\",\n    \"upside-down or downward curve\",\n    \"squiggly arc\"\n  ],\n  \"FULL_PROMPT_STRING\": \"A cinematic product photograph of [product from USER_CUSTOMIZATION] with a dark, sharp, silver/chrome finish and subtle warmth. The product is perfectly centered, tilted back dramatically with its bottom-front tip precisely touching the sharp center edge of a single, massive, dark horizon arc that spans the frame. This arc is a thin, sharp, soft-glow blue light, purplish-blue in the bottom-left, widening to a soft white-blue rim on the right, before fading to pitch black. The area below the arc is absolute black. There are NO reflections on the horizon. The background is pure, light-ray-free, halo-free black negative space. There is NO glow or light source in the top left corner. Key light from the top-left, rim light from the back-left, and soft fill from the bottom-right create a dramatic, volumetric, blue-dominated lighting scheme. The product is never cut off. 8k resolution, highly detailed.\"\n}",
    "images": [
      "https://images.meigen.ai/tweets/2015866705197580703/0.jpg"
    ],
    "mainImage": "https://images.meigen.ai/tweets/2015866705197580703/0.jpg",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429788421,
    "testedModel": "NanoBanana Pro",
    "sourceUrl": "https://www.meigen.ai/prompt/2015866705197580703",
    "resultImage": "https://images.meigen.ai/tweets/2015866705197580703/0.jpg"
  },
  {
    "id": "meigen-2033941378279883011-nanobanana-pro-prompt",
    "title": "NanoBanana Pro Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "NanoBanana Pro",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "CORE OBJECTIVE: Create a professional 8k studio editorial based on [ATTACHED_INPUT_IMAGE]. Analyze subject geometry,...",
    "prompt": "CORE OBJECTIVE: Create a professional 8k studio editorial based on [ATTACHED_INPUT_IMAGE]. Analyze subject geometry, material, and branding to maintain logic across 7 seamless panels.\n\nSTEP 1: DYNAMIC ANALYSIS\nIdentify: Subject, logo (or name), and material.\n\nMaterial Logic: Tech (sharp rim lights), Glass (refraction/caustics), Organic (soft light), Fashion (matte/satin sheen).\n\nCOMPOSITION & STRUCTURE\nSingle seamless image. Top: 1 Hero Panel. Bottom: 2x3 Grid (6 panels). Total 7 views. No text or borders (except Frame 2).\n\nPANEL SPECIFICATIONS\nMAIN HERO: Centered master portrait on infinite-curve background. Lighting highlights primary material.\n\nF1 (Macro): Extreme close-up on material \"DNA\" (microscopic grain, textures, or circuitry).\n\nF2 (Logo): 3D premium brand emblem centered on a minimalist studio backdrop.\n\nF3 (Scale): Subject in size-appropriate context (gallery for large, pedestal for small).\n\nF4 (Rhythm): High-angle \"knolling\" or grid repetition of components.\n\nF5 (Motion): Weightless action-still with environmental cues (vapor, sparks, or splashes).\n\nF6 (Form): High-contrast rim-lit profile focusing purely on the iconic silhouette.\n\nVISUAL ENFORCEMENT\nStyle: Ultra-high-end Studio Editorial.\n\nConsistency: 100% identical color and design details across all views.\n\nTechnical: 8k, ray-traced reflections, professional grading, global illumination.",
    "images": [
      "https://images.meigen.ai/tweets/2033941378279883011/0.jpg"
    ],
    "mainImage": "https://images.meigen.ai/tweets/2033941378279883011/0.jpg",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429789218,
    "testedModel": "NanoBanana Pro",
    "sourceUrl": "https://www.meigen.ai/prompt/2033941378279883011",
    "resultImage": "https://images.meigen.ai/tweets/2033941378279883011/0.jpg"
  },
  {
    "id": "meigen-2030906462999122123-nanobanana-pro-prompt",
    "title": "NanoBanana Pro Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "NanoBanana Pro",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "Luxury fashion advertisement poster, deep green background with a soft circular gradient behind the model, two...",
    "prompt": "Luxury fashion advertisement poster, deep green background with a soft circular gradient behind the model, two stylish female models standing full body. First model wearing a long elegant green dress with waist belt, white sneakers, sunglasses, holding a red handbag, confident pose with one hand on waist looking sideways. Second female model standing beside her in a different pose, slightly angled stance with relaxed arms, wearing a similar elegant fashion outfit matching the luxury theme. Studio lighting, minimal shadows, ultra-clean composition, premium fashion campaign style.\n\nAt the top place large bold luxury serif text “BRAND NAME” (same placement and style as luxury fashion brands).\n\nAt the bottom add text:\n“LUXURY THAT DEFINES YOU”\nBelow it smaller text:\n\nAdd a small side section titled “AVAILABLE COLORS” with three small circular color indicators: Green, Black, Red.\n\nHighly detailed, fashion catalog quality, DSLR photography style, 8k resolution, symmetrical layout, luxury branding aesthetic, professional advertising poster.",
    "images": [
      "https://images.meigen.ai/tweets/2030906462999122123/0.jpg"
    ],
    "mainImage": "https://images.meigen.ai/tweets/2030906462999122123/0.jpg",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429789768,
    "testedModel": "NanoBanana Pro",
    "sourceUrl": "https://www.meigen.ai/prompt/2030906462999122123",
    "resultImage": "https://images.meigen.ai/tweets/2030906462999122123/0.jpg"
  },
  {
    "id": "meigen-2048114730061926699-gpt-image-1-prompt",
    "title": "GPT Image 1 Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "GPT Image 1",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "[BRAND NAME = CHANGE TO YOUR BRAND]. Act as a Social Media Art Director and Digital Collage Artist specializing in...",
    "prompt": "[BRAND NAME = CHANGE TO YOUR BRAND]. \nAct as a Social Media Art Director and Digital Collage Artist specializing in bold, youth-oriented brand content for Instagram and digital campaigns. PHASE 1: CONCEPTUAL FRAMEWORK Create a dynamic digital collage that merges fashion photography with graphic design chaos. This is controlled rebellion – a composition that feels spontaneous and energetic while maintaining brand coherence. The aesthetic is anti-polished: torn edges, layered textures, hand-drawn elements, and bold color blocking that screams confidence and movement. PHASE 2: MODEL & PHOTOGRAPHY - Subject: One model (diverse casting, age 18-30) in a dynamic, confident pose - Pose Energy: 80% attitude, 20% natural – sitting, jumping, mid-motion, or power stance (avoid static standing) - Outfit: Street style/athleisure that aligns with [BRAND NAME] aesthetic – casual but styled - Hero Product: Feature 1 signature [BRAND NAME] product prominently (sneakers, bag, apparel) – this is the visual anchor - Photography Style: Editorial fashion cutout – model extracted from background with clean edges - Camera Angle: Slight low angle to empower subject (hero perspective) - Crop: Full body or 3/4 body showing hero product clearly - Background Removal: Model cut out cleanly for layering over collage elements PHASE 3: COLOR BLOCKING FOUNDATION - Primary Color Blob: Large organic shape (40-60% of composition) in bold, saturated brand color behind/around model - Shape Style: Irregular, hand-painted aesthetic – think Photoshop brush strokes or torn paper texture (NOT perfect geometric shapes) - Color Selection (Autonomous): Choose 1 hero color from [BRAND NAME] palette: - Texture: Visible brush strokes, grain, or subtle noise (15-25% opacity) – avoid flat digital fills - Placement: Blob positioned to frame model without obscuring key product details PHASE 4: GRAPHIC ELEMENTS LAYER Add 3-5 abstract graphic elements scattered across composition: - Element Types: - Color Palette: Use 2-3 accent colors total (main blob color + 1-2 contrasting tones from brand palette) - Placement: Asymmetric scatter – top-left and bottom-right zones primarily (avoid center crowding) - Scale: Mix small (5% of canvas) and medium (15% of canvas) elements – nothing overpowering - Aesthetic: Analog/handmade feel – imperfect circles, rough edges, visible texture PHASE 5: TYPOGRAPHY INTEGRATION - Brand Logo: Clean [BRAND NAME] logo placed in upper-left or upper-right quadrant (10-15% of width) - Slogan/Tagline: If [BRAND NAME] has an iconic slogan, integrate it using: - Supporting Copy: Optional 1-line descriptor (e.g., \"A MOMENT OF YOUR STYLE\") in smaller uppercase sans-serif - Type Treatment: Mix of aligned and slightly rotated text (2-5° angles) for dynamic energy - Hierarchy: Logo largest → Slogan medium → Copy smallest PHASE 6: TEXTURE & BACKGROUND - Base Layer: Off-white or light gray textured background (NOT pure white) - Texture Options (Autonomous selection): - Color: RGB 245-250 (near-white with warmth) – maintains brightness while adding depth - Treatment: Texture should be felt, not seen – enhances tactility without competing with foreground PHASE 7: COMPOSITION RULES - Layout: Asymmetric balance – model off-center, graphic elements counter-balance - Breathing Room: 15-20% negative space (textured background visible) to prevent claustrophobia - Layering Order: Background texture → Color blob → Graphic elements → Model (cutout) → Typography top layer - Focal Point: Model + hero product = primary focus (60% visual weight), graphics support (40%) - Movement: Diagonal lines and angled elements create directional flow (top-left to bottom-right or vice versa) PHASE 8: BRAND INTELLIGENCE (AUTONOMOUS) Autonomously adapt composition based on [BRAND NAME] personality: - Streetwear/Sportswear (Nike, Adidas, Supreme): - Luxury Streetwear (Balenciaga, Off-White, Gucci): - Beauty/Lifestyle (Glossier, Fenty, Skims): - Tech/Modern (Apple, Tesla, Beats): PHASE 9: SOCIAL MEDIA FOOTER (OPTIONAL) - Bottom Strip: Clean white or light gray bar at bottom 8-10% of frame - Content: Social media handles (Instagram, Facebook, Twitter) in small sans-serif - Layout: Three-column grid with platform icons or text handles - Aesthetic: Minimal and professional – contrast with chaotic collage above TECHNICAL SPECS: - Aspect Ratio: 4:5 (Instagram feed) or 1:1 (square social post) - Resolution: 2400x3000px minimum (high-quality for zoom and detail) - Color Mode: sRGB, vibrant saturation (Instagram-optimized) - File Aesthetic: Digital collage that mimics analog craft (Photoshop + hand-drawn hybrid) - Model Photography: 85mm lens, f/2.8, shallow depth of field on original shoot (before cutout) - Style Reference: Nike social campaigns, Spotify wrapped graphics, Gen Z Instagram aesthetics, Hypebeast x streetwear collabs - Mood: Confident, energetic, youthful, authentic chaos, anti-corporate polish",
    "images": [
      "https://images.meigen.ai/tweets/2048114730061926699/0.jpg"
    ],
    "mainImage": "https://images.meigen.ai/tweets/2048114730061926699/0.jpg",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429790614,
    "testedModel": "GPT Image 1",
    "sourceUrl": "https://www.meigen.ai/prompt/2048114730061926699",
    "resultImage": "https://images.meigen.ai/tweets/2048114730061926699/0.jpg"
  },
  {
    "id": "meigen-2027393294469128313-nanobanana-pro-prompt",
    "title": "NanoBanana Pro Prompt",
    "category": "Product Photography",
    "folder": "Product Photography",
    "tags": [
      "NanoBanana Pro",
      "Meigen",
      "Product Photography"
    ],
    "tagline": "[BRAND NAME]. Act as a fashion photographer and creative director shooting a high-end editorial lookbook for a...",
    "prompt": "[BRAND NAME]. Act as a fashion photographer and creative director shooting a high-end editorial lookbook for a bespoke football jersey designed by this brand.\nTHE SUBJECT & COMPOSITION (FLOATING & ANGLED):\nA single, premium custom football jersey is floating suspended in mid-air, centered in the frame. There is no hanger visible.\nCrucial Angle: The jersey is NOT presented flatly frontal. It is rotated slightly (approximately 15 degrees angled view) to show depth, form, and a dynamic profile. Despite floating, the fabric must show realistic weight, deep gravity-defying folds, creases, and natural wrinkles. It must feel like a real, heavy garment frozen in time, not a stiff 3D model.\nBRANDED DESIGN & AESTHETICS:\nThe jersey's design is a sophisticated interpretation of [BRAND NAME]'s visual identity.\nBranding Placement: The official [BRAND NAME] logo is authentically applied as the main club crest on the chest (e.g., embroidered patch or high-quality heat transfer).\nMATERIALITY & TEXTURE (CRITICAL):\nThe focus remains on luxurious, tactile textures.\nFabric: A heavyweight, retro-inspired athletic cotton-blend or technical knit with a visible, coarse weave structure.\nENVIRONMENT & BACKGROUND (WHITE STUDIO):\nThe jersey floats within an abstract, infinite white photo studio cyclorama space. The background is completely seamless, pure, clean white, and minimalist, with absolutely zero distractions, placing total focus on the suspended garment.\nLIGHTING & PHOTOGRAPHY STYLE:\nStyle: Hyper-realistic editorial fashion photography. Clean, high-key aesthetic.\nLighting: sophisticated studio lighting. Soft, diffused light that sculpts the folds of the fabric and highlights the texture against the pure white background. Subtle soft shadows might be cast on the jersey itself to define its form in the white space.",
    "images": [
      "https://images.meigen.ai/tweets/2027393294469128313/0.jpg"
    ],
    "mainImage": "https://images.meigen.ai/tweets/2027393294469128313/0.jpg",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429791287,
    "testedModel": "NanoBanana Pro",
    "sourceUrl": "https://www.meigen.ai/prompt/2027393294469128313",
    "resultImage": "https://images.meigen.ai/tweets/2027393294469128313/0.jpg"
  },
  {
    "id": "prompthero-cb9c7fcac70",
    "title": "$undefined",
    "category": "Fashion",
    "folder": "Fashion",
    "tags": [
      "Stable Diffusion 3.5-large",
      "PromptHero",
      "Fashion"
    ],
    "tagline": "Fashion shoot, Jacquemus and Moncler collaboration: dark blue translucent futuristic sunglasses, hyper-realistic,...",
    "prompt": "Fashion shoot, Jacquemus and Moncler collaboration: dark blue translucent futuristic sunglasses, hyper-realistic, detailed 8k, realistic",
    "images": [
      "https://cdn.prompthero.com/kzv2emvyq5hjywzq599w0vxeog-stable-diffusion-35-large-fashion-shoot-jacquemus-and-moncler-collaboration-dark-blue-translucent-futuristic-sunglasses-hyper-realistic-detailed-8k-realistic.jpeg"
    ],
    "mainImage": "https://cdn.prompthero.com/kzv2emvyq5hjywzq599w0vxeog-stable-diffusion-35-large-fashion-shoot-jacquemus-and-moncler-collaboration-dark-blue-translucent-futuristic-sunglasses-hyper-realistic-detailed-8k-realistic.jpeg",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429792014,
    "testedModel": "Stable Diffusion 3.5-large",
    "sourceUrl": "https://prompthero.com/prompt/cb9c7fcac70-stable-diffusion-35-large-fashion-shoot-jacquemus-and-moncler-collaboration-dark-blue-translucent-futuristic-sunglasses-hyper-realistic-detailed-8k-realistic",
    "resultImage": "https://cdn.prompthero.com/kzv2emvyq5hjywzq599w0vxeog-stable-diffusion-35-large-fashion-shoot-jacquemus-and-moncler-collaboration-dark-blue-translucent-futuristic-sunglasses-hyper-realistic-detailed-8k-realistic.jpeg"
  },
  {
    "id": "prompthero-3a2fdc7e351",
    "title": "$undefined",
    "category": "Fashion",
    "folder": "Fashion",
    "tags": [
      "Hero 1.0",
      "PromptHero",
      "Fashion"
    ],
    "tagline": "high-end portrait photography, editorial studio photography, cinematic color grading, vertical composition with...",
    "prompt": "high-end portrait photography, editorial studio photography, cinematic color grading, vertical composition with dramatic negative space above the subject, slightly low angle, centered framing, commercial extreme quality color portrait photography, shot on full-frame camera, 85mm portrait lens, precise focus on facial textures, shallow depth of field, solitary handsome male model sitting in a minimalist chair, relaxed yet guarded posture, one hand resting near the chin, calm intense expression, wearing a textured heavy knit charcoal turtleneck and a tailored muted dark-olive wool overcoat, raw studio environment with a visible overhead softbox light source, clean seamless studio floor fading into darkness, minimalist and cold studio setting, introspective mood, quiet tension, single top-down key light creating strong highlights and deep shadows, low-key lighting with controlled falloff, chiaroscuro effect, desaturated earthy color palette with cold icy undertones, cinematic muted colors, extreme tonal range, crisp skin texture, intricate knit and wool fabric detail preserved, rich detailed textures --ar 9:16 --raw",
    "images": [
      "https://cdn.prompthero.com/tpxza59ruqefvbwv84anlebic2-hero-10-high-end-portrait-photography-editorial-studio-photography-cinematic-color-grading-vertical-composition-with-dramatic-negative-space-above-the-subject-slightly.jpeg"
    ],
    "mainImage": "https://cdn.prompthero.com/tpxza59ruqefvbwv84anlebic2-hero-10-high-end-portrait-photography-editorial-studio-photography-cinematic-color-grading-vertical-composition-with-dramatic-negative-space-above-the-subject-slightly.jpeg",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429792646,
    "testedModel": "Hero 1.0",
    "sourceUrl": "https://prompthero.com/prompt/3a2fdc7e351-hero-10-high-end-portrait-photography-editorial-studio-photography-cinematic-color-grading-vertical-composition-with-dramatic-negative-space-above-the-subject-slightly",
    "resultImage": "https://cdn.prompthero.com/tpxza59ruqefvbwv84anlebic2-hero-10-high-end-portrait-photography-editorial-studio-photography-cinematic-color-grading-vertical-composition-with-dramatic-negative-space-above-the-subject-slightly.jpeg"
  },
  {
    "id": "prompthero-a5f4bc8959a",
    "title": "$undefined",
    "category": "Fashion",
    "folder": "Fashion",
    "tags": [
      "Hero 1.0",
      "PromptHero",
      "Fashion"
    ],
    "tagline": "high-end portrait photography, editorial studio photography, cinematic color grading, vertical composition with...",
    "prompt": "high-end portrait photography, editorial studio photography, cinematic color grading, vertical composition with dramatic negative space above the subject, slightly low angle, centered framing, commercial extreme quality color portrait photography, shot on full-frame camera, 85mm portrait lens, precise focus on facial textures, shallow depth of field, solitary handsome male model sitting in a minimalist chair, relaxed yet guarded posture, one hand resting near the chin, calm intense expression, wearing a textured heavy knit charcoal turtleneck and a tailored muted dark-olive wool overcoat, raw studio environment with a visible overhead softbox light source, clean seamless studio floor fading into darkness, minimalist and cold studio setting, introspective mood, quiet tension, single top-down key light creating strong highlights and deep shadows, low-key lighting with controlled falloff, chiaroscuro effect, desaturated earthy color palette with cold icy undertones, cinematic muted colors, extreme tonal range, crisp skin texture, intricate knit and wool fabric detail preserved, rich detailed textures --ar 9:16 --raw",
    "images": [
      "https://cdn.prompthero.com/hgx0lhznnf6ynbrc5wlus4q7kn-hero-10-high-end-portrait-photography-editorial-studio-photography-cinematic-color-grading-vertical-composition-with-dramatic-negative-space-above-the-subject-slightly.jpeg"
    ],
    "mainImage": "https://cdn.prompthero.com/hgx0lhznnf6ynbrc5wlus4q7kn-hero-10-high-end-portrait-photography-editorial-studio-photography-cinematic-color-grading-vertical-composition-with-dramatic-negative-space-above-the-subject-slightly.jpeg",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429793444,
    "testedModel": "Hero 1.0",
    "sourceUrl": "https://prompthero.com/prompt/a5f4bc8959a-hero-10-high-end-portrait-photography-editorial-studio-photography-cinematic-color-grading-vertical-composition-with-dramatic-negative-space-above-the-subject-slightly",
    "resultImage": "https://cdn.prompthero.com/hgx0lhznnf6ynbrc5wlus4q7kn-hero-10-high-end-portrait-photography-editorial-studio-photography-cinematic-color-grading-vertical-composition-with-dramatic-negative-space-above-the-subject-slightly.jpeg"
  },
  {
    "id": "prompthero-e9eea831c6e",
    "title": "$undefined",
    "category": "Fashion",
    "folder": "Fashion",
    "tags": [
      "Midjourney 6",
      "PromptHero",
      "Fashion"
    ],
    "tagline": "fashion editorial photography, front shot, full-body, professional korean male model, shot with hasselblad x2d 100c,...",
    "prompt": "fashion editorial photography, front shot, full-body, professional korean male model, shot with hasselblad x2d 100c, xcd 90mm f/2.5 lens, f/3.2, 1/200s, iso 100, cinematic sepia color grading with golden hour warmth, dramatic black silhouette against burnt umber to honey amber gradient backdrop, avant-garde composition with tilted head pose, staring to camera, profound gaze, elongated body stance, flowing black turtleneck, professional main fresnel light at 60-degree angle with silk diffusion, rim light with cto gel at 75-degree angle, haze machine for ethereal atmosphere, feathered shadows, contrast curve manipulation, selective dodge and burn, grain texture overlay, color temperature adjustment at 5500k to 3200k gradient, ultra sharp details, raw format, inspired by paolo roversi lighting technique, hyper realistic, rich detail --ar 9:16 --quality 2 --style raw --personalize nq7rq2j --stylize 500 --v 6.1",
    "images": [
      "https://cdn.prompthero.com/x82wr5tjyoa4ge6tqw1wwysxtojo-midjourney-6-wwwgraytheorystudiocom-fashion-editorial-photography-front-shot-full-body-professional-korean-male-model-shot-with-hasselblad-x2d-100c-xcd-90mm-f25-lens.png"
    ],
    "mainImage": "https://cdn.prompthero.com/x82wr5tjyoa4ge6tqw1wwysxtojo-midjourney-6-wwwgraytheorystudiocom-fashion-editorial-photography-front-shot-full-body-professional-korean-male-model-shot-with-hasselblad-x2d-100c-xcd-90mm-f25-lens.png",
    "featuredInSlider": true,
    "versions": [],
    "usageCount": 0,
    "lastUsedAt": 0,
    "updatedAt": 1780429795281,
    "testedModel": "Midjourney 6",
    "sourceUrl": "https://prompthero.com/prompt/e9eea831c6e-midjourney-6-wwwgraytheorystudiocom-fashion-editorial-photography-front-shot-full-body-professional-korean-male-model-shot-with-hasselblad-x2d-100c-xcd-90mm-f25-lens",
    "resultImage": "https://cdn.prompthero.com/x82wr5tjyoa4ge6tqw1wwysxtojo-midjourney-6-wwwgraytheorystudiocom-fashion-editorial-photography-front-shot-full-body-professional-korean-male-model-shot-with-hasselblad-x2d-100c-xcd-90mm-f25-lens.png"
  },
  {
    "id": "local-0-prompt",
    "title": "Premium Watch Poster Prompt",
    "category": "Product Photography",
    "tag": "Product Photography",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0.avif.",
    "prompt": "Create a premium watch product poster matching the reference image: a luxury wristwatch hero shot on a deep green editorial background, refined typography, dramatic side lighting, glossy reflections, expensive magazine-ad composition, sharp product details, realistic shadows, cinematic commercial finish.",
    "image": "0.avif",
    "images": [
      "0.avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-1-prompt",
    "title": "Cinematic Urban Action Prompt",
    "category": "Cinematic",
    "tag": "Cinematic",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 1.avif.",
    "prompt": "Create a cinematic urban action scene matching the reference image: masked riders moving through a moody city tunnel, blue-black lighting, wet concrete reflections, motion blur, tense film-still atmosphere, high contrast, realistic grading, dramatic depth.",
    "image": "1.avif",
    "images": [
      "1.avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-1-prompt",
    "title": "Dark Futuristic Fashion Poster Prompt",
    "category": "Fashion",
    "tag": "Fashion",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (1).avif.",
    "prompt": "Create a dark futuristic fashion poster matching the reference image: full-body streetwear model in glossy black styling, aggressive editorial lighting, vertical poster layout, smoke and shadow, premium typography, high-fashion cyber mood, realistic texture detail.",
    "image": "0 (1).avif",
    "images": [
      "0 (1).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-2-prompt",
    "title": "Dual Movie Poster Collage Prompt",
    "category": "Cinematic",
    "tag": "Cinematic",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (2).avif.",
    "prompt": "Create a dual movie poster collage matching the reference image: two dark cinematic posters side by side, gritty title treatment, dramatic character silhouettes, black and steel-blue palette, blockbuster key art lighting, realistic film poster composition.",
    "image": "0 (2).avif",
    "images": [
      "0 (2).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-3-prompt",
    "title": "Orange Sneaker Campaign Prompt",
    "category": "Product Photography",
    "tag": "Product Photography",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (3).avif.",
    "prompt": "Create an orange sneaker advertising poster matching the reference image: athletic shoe as the hero product, bold orange background, energetic fashion campaign styling, crisp studio light, dynamic layout, high-end streetwear typography, realistic product detail.",
    "image": "0 (3).avif",
    "images": [
      "0 (3).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-4-prompt",
    "title": "Mango Editorial Fashion Prompt",
    "category": "Fashion",
    "tag": "Fashion",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (4).avif.",
    "prompt": "Create a luxury fashion editorial matching the reference image: female model in brown outerwear and black sunglasses, clean studio composition, understated brand typography, warm neutral styling, realistic skin and fabric detail, magazine campaign finish.",
    "image": "0 (4).avif",
    "images": [
      "0 (4).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-5-prompt",
    "title": "Rainforest Bottle Product Prompt",
    "category": "Product Photography",
    "tag": "Product Photography",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (5).avif.",
    "prompt": "Create a rainforest product advertisement matching the reference image: slim red cosmetic or fragrance bottle placed in lush wet greenery, moss, vines, soft mist, natural highlights, premium botanical campaign mood, crisp label detail.",
    "image": "0 (5).avif",
    "images": [
      "0 (5).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-6-prompt",
    "title": "Phone Fashion Ad Prompt",
    "category": "Product Photography",
    "tag": "Product Photography",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (6).avif.",
    "prompt": "Create a futuristic phone fashion advertisement matching the reference image: stylish model holding a smartphone close to camera, black sunglasses, cool editorial lighting, dark luxury background, glossy product focus, hyper-real commercial finish.",
    "image": "0 (6).avif",
    "images": [
      "0 (6).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-7-prompt",
    "title": "Green Luxury Editorial Prompt",
    "category": "Fashion",
    "tag": "Fashion",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (7).avif.",
    "prompt": "Create a green luxury editorial poster matching the reference image: ornate botanical background, premium serif typography, mysterious fashion subject, emerald and gold palette, layered magazine cover composition, cinematic realism.",
    "image": "0 (7).avif",
    "images": [
      "0 (7).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-8-prompt",
    "title": "Premium T-Shirt Poster Prompt",
    "category": "Product Photography",
    "tag": "Product Photography",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (8).avif.",
    "prompt": "Create a premium apparel product poster matching the reference image: beige t-shirt centered as a clean hero product, minimal luxury retail layout, bold premium typography, soft studio shadows, crisp garment texture, polished catalog finish.",
    "image": "0 (8).avif",
    "images": [
      "0 (8).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-9-prompt",
    "title": "Tropical Beverage Campaign Prompt",
    "category": "Product Photography",
    "tag": "Product Photography",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (9).avif.",
    "prompt": "Create a tropical beverage product campaign matching the reference image: colorful drink bottle surrounded by citrus, flowers, ice, bright daylight, sparkling condensation, beach-commercial energy, detailed packaging and vibrant composition.",
    "image": "0 (9).avif",
    "images": [
      "0 (9).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-10-prompt",
    "title": "Fresh Drink Lifestyle Ad Prompt",
    "category": "Product Photography",
    "tag": "Product Photography",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (10).avif.",
    "prompt": "Create a fresh beverage lifestyle advertisement matching the reference image: pouch or bottle drink packaging with smiling lifestyle model, bright grocery campaign colors, fruit accents, playful composition, clean readable brand layout, realistic commercial lighting.",
    "image": "0 (10).avif",
    "images": [
      "0 (10).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-11-prompt",
    "title": "Jungle Cosmetic Product Prompt",
    "category": "Product Photography",
    "tag": "Product Photography",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (11).avif.",
    "prompt": "Create a jungle cosmetic product hero image matching the reference: elegant white product bottle on a rock in dense tropical foliage, rain droplets, soft natural backlight, premium skincare campaign realism, sharp packshot detail.",
    "image": "0 (11).avif",
    "images": [
      "0 (11).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-12-prompt",
    "title": "Love Sneaker Poster Prompt",
    "category": "Product Photography",
    "tag": "Product Photography",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (12).avif.",
    "prompt": "Create a sneaker poster matching the reference image: white sneaker suspended or staged in a dramatic black scene, bold LOVE typography, urban fashion campaign mood, strong rim light, gritty texture, high contrast commercial finish.",
    "image": "0 (12).avif",
    "images": [
      "0 (12).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-13-prompt",
    "title": "Ornate Pirate Poster Prompt",
    "category": "Cinematic",
    "tag": "Cinematic",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (13).avif.",
    "prompt": "Create an ornate fantasy pirate poster matching the reference image: decorative green-and-gold frame, pirate treasure mood, cinematic title typography, magical particles, antique illustration texture mixed with realistic poster lighting.",
    "image": "0 (13).avif",
    "images": [
      "0 (13).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-14-prompt",
    "title": "Orange Couple Fashion Ad Prompt",
    "category": "Fashion",
    "tag": "Fashion",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (14).avif.",
    "prompt": "Create an orange fashion advertisement matching the reference image: two stylish models posed in clean studio lighting, bold orange background blocks, modern editorial layout, premium clothing campaign typography, realistic fabric detail.",
    "image": "0 (14).avif",
    "images": [
      "0 (14).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-15-prompt",
    "title": "Rust Editorial Fashion Prompt",
    "category": "Fashion",
    "tag": "Fashion",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (15).avif.",
    "prompt": "Create a rust-toned fashion editorial poster matching the reference image: model in sunglasses and draped clothing, warm earthy palette, magazine cover composition, bold vertical typography, realistic skin texture, luxe campaign finish.",
    "image": "0 (15).avif",
    "images": [
      "0 (15).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-16-prompt",
    "title": "Street Poster Collage Prompt",
    "category": "Fashion",
    "tag": "Fashion",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (16).avif.",
    "prompt": "Create a streetwear poster collage matching the reference image: male model layered with graphic stickers and bold magazine text, black-red-white palette, urban editorial design, flash photography feel, detailed print texture.",
    "image": "0 (16).avif",
    "images": [
      "0 (16).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-17-prompt",
    "title": "Pop Fashion Contact Sheet Prompt",
    "category": "Fashion",
    "tag": "Fashion",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (17).avif.",
    "prompt": "Create a pop fashion contact-sheet poster matching the reference image: multiple colorful panels featuring a model and outfit variations, primary color blocks, playful editorial layout, clean print design, sharp studio photography.",
    "image": "0 (17).avif",
    "images": [
      "0 (17).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-18-prompt",
    "title": "Neo Tokyo Anime Fashion Prompt",
    "category": "Anime",
    "tag": "Anime",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (18).avif.",
    "prompt": "Create a Neo Tokyo anime fashion poster matching the reference image: stylish female character, red and white Japanese magazine layout, cyber streetwear energy, bold typography, high detail anime rendering, glossy editorial print finish.",
    "image": "0 (18).avif",
    "images": [
      "0 (18).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-19-prompt",
    "title": "Motion Fashion Street Prompt",
    "category": "Fashion",
    "tag": "Fashion",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (19).avif.",
    "prompt": "Create a motion-blur street fashion shot matching the reference image: model seated or posed near a car in a fast urban scene, orange-green color trails, cinematic panning blur, fashionable outfit, realistic editorial grading.",
    "image": "0 (19).avif",
    "images": [
      "0 (19).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-20-prompt",
    "title": "Cyberpunk Portrait Prompt",
    "category": "Anime",
    "tag": "Anime",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (20).avif.",
    "prompt": "Create a cyberpunk portrait matching the reference image: futuristic female character with glowing blue digital environment, neon reflections, sharp face detail, sci-fi fashion styling, cinematic lighting, high-detail anime-real hybrid finish.",
    "image": "0 (20).avif",
    "images": [
      "0 (20).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-21-prompt",
    "title": "Black White Fashion Portrait Prompt",
    "category": "Fashion",
    "tag": "Fashion",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (21).avif.",
    "prompt": "Create a black-and-white fashion portrait matching the reference image: stylish subject in sunglasses and layered outfit, dramatic monochrome lighting, editorial magazine mood, grainy film texture, confident pose, sharp details.",
    "image": "0 (21).avif",
    "images": [
      "0 (21).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-22-prompt",
    "title": "Identity Grid Portrait Prompt",
    "category": "Fashion",
    "tag": "Fashion",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (22).avif.",
    "prompt": "Create a repeated identity-grid portrait matching the reference image: multiple passport-style headshots of the same model, sunglasses variations, clean editorial grid, neutral background, fashion lookbook precision, realistic studio lighting.",
    "image": "0 (22).avif",
    "images": [
      "0 (22).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-23-prompt",
    "title": "Forest Light Leak Portrait Prompt",
    "category": "Cinematic",
    "tag": "Cinematic",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (23).avif.",
    "prompt": "Create a cinematic forest portrait matching the reference image: female subject standing in misty trees, vertical light leak, soft teal-orange grade, dreamy film still atmosphere, realistic depth and natural backlight.",
    "image": "0 (23).avif",
    "images": [
      "0 (23).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-24-prompt",
    "title": "Urban Couple Film Still Prompt",
    "category": "Cinematic",
    "tag": "Cinematic",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (24).avif.",
    "prompt": "Create an urban couple film still matching the reference image: two stylish people walking through a bright city passage, blurred architecture, soft cinematic backlight, elegant editorial realism, documentary fashion mood.",
    "image": "0 (24).avif",
    "images": [
      "0 (24).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-25-prompt",
    "title": "Minimal Sunglasses Portrait Prompt",
    "category": "Fashion",
    "tag": "Fashion",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (25).avif.",
    "prompt": "Create a minimal high-fashion sunglasses portrait matching the reference image: bald model in black styling, gold futuristic eyewear, dark studio background, clean luxury campaign lighting, realistic skin and fabric texture.",
    "image": "0 (25).avif",
    "images": [
      "0 (25).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-26-prompt",
    "title": "Wide Angle Snow Fashion Prompt",
    "category": "Fashion",
    "tag": "Fashion",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (26).avif.",
    "prompt": "Create a wide-angle snow fashion editorial matching the reference image: model standing on bright winter street, oversized hat or sculptural styling, crisp white environment, minimal composition, realistic daylight, magazine fashion mood.",
    "image": "0 (26).avif",
    "images": [
      "0 (26).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-27-prompt",
    "title": "Red Action Movie Poster Prompt",
    "category": "Cinematic",
    "tag": "Cinematic",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (27).avif.",
    "prompt": "Create a red action movie poster matching the reference image: intense hero character, explosive background, bold distressed typography, dynamic diagonal composition, gritty cinematic lighting, blockbuster poster finish.",
    "image": "0 (27).avif",
    "images": [
      "0 (27).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-28-prompt",
    "title": "Blue Vision Product Poster Prompt",
    "category": "Product Photography",
    "tag": "Product Photography",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (28).avif.",
    "prompt": "Create a blue futuristic product poster matching the reference image: sleek chair or tech object as hero, giant VISION typography, glossy blue studio environment, premium concept design, clean reflections, commercial realism.",
    "image": "0 (28).avif",
    "images": [
      "0 (28).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-29-prompt",
    "title": "Automotive Impact Poster Prompt",
    "category": "Cars",
    "tag": "Cars",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (29).avif.",
    "prompt": "Create an automotive impact poster matching the reference image: modified car in dramatic motion, sparks or debris, dark action background, bold movie-style composition, realistic metal reflections, high-energy racing poster look.",
    "image": "0 (29).avif",
    "images": [
      "0 (29).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "local-0-30-prompt",
    "title": "Cyber Streetwear Poster Prompt",
    "category": "Fashion",
    "tag": "Fashion",
    "folder": "Local Assets",
    "description": "Prompt card generated for the local reference image 0 (30).avif.",
    "prompt": "Create a cyber streetwear poster matching the reference image: neon-lit male model in layered fashion, purple and electric color accents, gritty urban poster design, bold typography, cinematic editorial photography.",
    "image": "0 (30).avif",
    "images": [
      "0 (30).avif"
    ],
    "sourceUrl": "",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  },
  {
    "id": "meigen-community-1bf67250-7d0b-4525-a910-a23a2c8a7ec4",
    "title": "Community Meigen Editorial Prompt",
    "category": "Fashion",
    "tag": "Fashion",
    "folder": "Meigen",
    "description": "Prompt extracted from Meigen community prompt page and paired with the downloaded local image.",
    "prompt": "Create a highly detailed editorial image matching the reference, with premium lighting, realistic textures, polished composition, and cinematic visual style.",
    "image": "community_1bf67250-7d0b-4525-a910-a23a2c8a7ec4.avif",
    "images": [
      "community_1bf67250-7d0b-4525-a910-a23a2c8a7ec4.avif"
    ],
    "sourceUrl": "https://www.meigen.ai/prompt/community_1bf67250-7d0b-4525-a910-a23a2c8a7ec4",
    "isFavorite": false,
    "isPinned": false,
    "createdAt": "2026-06-03T00:00:00.000Z",
    "updatedAt": "2026-06-03T00:00:00.000Z"
  }
];

const expansionPromptData = [];

const categoriesEl = document.getElementById("categories");
const categoriesTitleEl = document.getElementById("categoriesTitle");
const quickFiltersEl = document.getElementById("quickFilters");
const heroSectionEl = document.getElementById("heroSection");
const promptGridEl = document.getElementById("promptGrid");
const promptsPanelEl = document.getElementById("promptsPanel");
const detailViewEl = document.getElementById("detailView");
const imagePromptsViewEl = document.getElementById("imagePromptsView");
const adminViewEl = document.getElementById("adminView");
const imagePromptGridEl = document.getElementById("imagePromptGrid");
const imageBackBtn = document.getElementById("imageBackBtn");
const detailTitleEl = document.getElementById("detailTitle");
const detailTaglineEl = document.getElementById("detailTagline");
const detailPromptTextEl = document.getElementById("detailPromptText");
const screenshotsRowEl = document.getElementById("screenshotsRow");
const togglePinBtn = document.getElementById("togglePinBtn");
const toggleFavoriteBtn = document.getElementById("toggleFavoriteBtn");
const copyBtn = document.getElementById("copyBtn");
const detailTestBtn = document.getElementById("detailTestBtn");
const saveToPromptTyperBtn = document.getElementById("saveToPromptTyperBtn");
const backBtn = document.getElementById("backBtn");
const bridgeStatusEl = document.getElementById("bridgeStatus");
const searchForm = document.getElementById("searchForm");
const searchInputEl = document.getElementById("searchInput");
const searchClearBtn = document.getElementById("searchClearBtn");
const folderFilterEl = document.getElementById("folderFilter");
const tagFilterEl = document.getElementById("tagFilter");
const sortFilterEl = document.getElementById("sortFilter");
const heroTrackEl = document.getElementById("heroTrack");
const heroDotsEl = document.getElementById("heroDots");
const heroKickerEl = document.getElementById("heroKicker");
const heroHeadlineEl = document.getElementById("heroHeadline");
const heroDescriptionEl = document.getElementById("heroDescription");
const openAdminBtn = document.getElementById("openAdminBtn");
const heroOpenBtn = document.getElementById("heroOpenBtn");
const heroBrowseBtn = document.getElementById("heroBrowseBtn");
const heroPrevBtn = document.getElementById("heroPrevBtn");
const heroNextBtn = document.getElementById("heroNextBtn");
const userSessionChipEl = document.getElementById("userSessionChip");
const logoutBtnEl = document.getElementById("logoutBtn");
const welcomeBannerEl = document.getElementById("welcomeBanner");
const appToastEl = document.getElementById("appToast");
const closeAdminBtn = document.getElementById("closeAdminBtn");
const adminForm = document.getElementById("adminForm");
const adminPromptIdEl = document.getElementById("adminPromptId");
const adminTitleEl = document.getElementById("adminTitle");
const adminCategoryEl = document.getElementById("adminCategory");
const adminFolderEl = document.getElementById("adminFolder");
const adminTagsEl = document.getElementById("adminTags");
const adminTaglineEl = document.getElementById("adminTagline");
const adminPromptEl = document.getElementById("adminPrompt");
const adminImageEl = document.getElementById("adminImage");
const adminFeaturedEl = document.getElementById("adminFeatured");
const adminImagePreviewWrapEl = document.getElementById("adminImagePreviewWrap");
const adminImagePreviewEl = document.getElementById("adminImagePreview");
const adminResetBtn = document.getElementById("adminResetBtn");
const adminStatusEl = document.getElementById("adminStatus");
const adminListEl = document.getElementById("adminList");
const exportPromptsBtn = document.getElementById("exportPromptsBtn");
const importPromptsBtn = document.getElementById("importPromptsBtn");
const importPromptsFile = document.getElementById("importPromptsFile");
const variablesModalEl = document.getElementById("variablesModal");
const variablesHelpEl = document.getElementById("variablesHelp");
const variablesFormEl = document.getElementById("variablesForm");
const variablesCancelBtn = document.getElementById("variablesCancelBtn");
const variablesSubmitBtn = document.getElementById("variablesSubmitBtn");
const testModalEl = document.getElementById("testModal");
const testModalTitleEl = document.getElementById("testModalTitle");
const testInputEl = document.getElementById("testInput");
const testOutputEl = document.getElementById("testOutput");
const testHintEl = document.getElementById("testHint");
const testRunBtn = document.getElementById("testRunBtn");
const testCloseBtn = document.getElementById("testCloseBtn");
const aiLauncherRowEl = document.getElementById("aiLauncherRow");

const promptTyperBridgeUrl = "http://127.0.0.1:8765";

let promptData = [];
let selectedCategory = "All";
let sliderImagePrompts = [];
let featuredHeroSlides = [];
let currentDetailPrompt = null;
let pendingAdminImageData = "";
let editingExistingImage = "";
let searchQuery = "";
let activeQuickFilter = "all";
let promptMeta = {};
let activeFolderFilter = "";
let activeTagFilter = "";
let activeSortFilter = "smart";
let selectedPromptIndex = -1;
let pendingVariableSubmission = null;
let pendingPlaygroundPrompt = null;
let renderedPromptIds = [];
let customAiLaunchers = [];
let currentSessionUser = null;

const promptMetaStorageKey = "prompt_bank_meta_v1";
const aiLaunchersStorageKey = "prompt_bank_ai_launchers_v1";
const promptLibraryCacheKey = "prompt_bank_library_all_assets_v1";
const promptCatalogVersionKey = "prompt_bank_catalog_version_v1";
const promptCatalogVersion = "2026-06-03-all-assets-v1";
const heroSliderEnabled = true;
const promptImageBucket = window.PROMPT_BANK_SUPABASE?.promptImageBucket || "prompt-images";
const defaultAiLaunchers = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    symbol: "C",
    iconUrl: "https://www.google.com/s2/favicons?domain=chatgpt.com&sz=64",
    urlTemplate: "https://chatgpt.com/?q={{prompt}}",
    homeUrl: "https://chatgpt.com/",
    prefillMode: "url"
  },
  {
    id: "gemini",
    name: "Gemini",
    symbol: "G",
    iconUrl: "https://www.google.com/s2/favicons?domain=gemini.google.com&sz=64",
    urlTemplate: "https://gemini.google.com/app",
    homeUrl: "https://gemini.google.com/app",
    prefillMode: "clipboard"
  },
  {
    id: "grok",
    name: "Grok",
    symbol: "X",
    iconUrl: "https://www.google.com/s2/favicons?domain=grok.com&sz=64",
    urlTemplate: "https://grok.com/",
    homeUrl: "https://grok.com/",
    prefillMode: "clipboard"
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    symbol: "D",
    iconUrl: "https://www.google.com/s2/favicons?domain=chat.deepseek.com&sz=64",
    urlTemplate: "https://chat.deepseek.com/",
    homeUrl: "https://chat.deepseek.com/",
    prefillMode: "clipboard"
  },
  {
    id: "perchance",
    name: "Perchance",
    symbol: "P",
    iconUrl: "https://www.google.com/s2/favicons?domain=perchance.org&sz=64",
    urlTemplate: "https://perchance.org/ai-text-generator",
    homeUrl: "https://perchance.org/ai-text-generator",
    prefillMode: "clipboard"
  }
];
const netTimeoutMs = 12000;
const maxImageUploadBytes = 8 * 1024 * 1024;
const visualCategories = [
  "Fashion",
  "Anime",
  "Cinematic",
  "Product Photography",
  "Architecture",
  "Fantasy",
  "Cars",
  "Food"
];

function inferVisualCategory(item) {
  const category = String(item?.category || "").trim();
  if (visualCategories.includes(category)) return category;
  const text = [item?.title, item?.category, item?.folder, item?.tagline, (item?.tags || []).join(" "), item?.prompt]
    .join(" ")
    .toLowerCase();
  if (/anime|manga|character|toon/.test(text)) return "Anime";
  if (/product|ecommerce|catalog|brand|packshot|ad copy|landing page/.test(text)) return "Product Photography";
  if (/architecture|interior|building|space|room/.test(text)) return "Architecture";
  if (/fantasy|magic|myth|dragon|surreal/.test(text)) return "Fantasy";
  if (/car|automotive|vehicle|bike/.test(text)) return "Cars";
  if (/food|restaurant|recipe|dish|drink/.test(text)) return "Food";
  if (/fashion|outfit|dress|wear|runway|lookbook|portrait|model|style/.test(text)) return "Fashion";
  return "Cinematic";
}

function getResultImage(item) {
  return item.resultImage || item.mainImage || item.heroImage || item.image || item.images?.[0] || "";
}

function showToast(message) {
  if (!appToastEl || !message) return;
  appToastEl.textContent = message;
  appToastEl.classList.remove("hidden");
  window.clearTimeout(showToast._timer);
  showToast._timer = window.setTimeout(() => {
    appToastEl.classList.add("hidden");
  }, 2600);
}

function applySessionUi(user) {
  if (!user) return;
  const fullName = String(user.fullName || "User").trim();
  const firstName = fullName.split(/\s+/)[0] || "User";
  if (userSessionChipEl) {
    userSessionChipEl.textContent = `Hi ${firstName}!`;
  }
  if (welcomeBannerEl) {
    welcomeBannerEl.textContent = "Welcome to Prompt Bank - Your Personal Fashion AI Studio";
  }
  if (openAdminBtn) {
    openAdminBtn.classList.remove("hidden");
    openAdminBtn.textContent = "Add Prompt";
  }
}

function getCloudClient() {
  return window.PromptBankAuth?.getSupabaseClient?.() || null;
}

function isCloudEnabled() {
  return Boolean(getCloudClient());
}

function canManagePrompt(item) {
  if (!currentSessionUser || !item) return false;
  if (String(currentSessionUser.role || "user") === "admin") return true;
  return String(item.creatorId || "") === String(currentSessionUser.id || "");
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseTagList(value) {
  if (Array.isArray(value)) {
    return [...new Set(value.map((tag) => String(tag || "").trim()).filter(Boolean))];
  }
  return [...new Set(String(value || "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean))];
}

function normalizePrompt(item, index) {
  const title = String(item.title || `Untitled Prompt ${index + 1}`).trim();
  const prompt = String(item.prompt || item.content || "").trim();
  const category = String(item.category || "General").trim() || "General";
  const folder = String(item.folder || category || "General").trim() || "General";
  const tags = parseTagList(item.tags);
  const tagline = String(item.tagline || item.description || "").trim();
  const id = String(item.id || slugify(title) || `prompt-${index + 1}`);
  const resultImage = String(getResultImage(item)).trim();
  const mainImage = resultImage;
  const images = Array.isArray(item.images)
    ? item.images.filter((image) => typeof image === "string" && image.trim())
    : [];
  if (resultImage && !images.includes(resultImage)) {
    images.unshift(resultImage);
  }
  const normalizedSeed = { ...item, title, category, folder, tags, tagline, prompt };
  const visualCategory = String(item.visualCategory || inferVisualCategory(normalizedSeed)).trim();
  const model = String(item.model || item.testedModel || "AI Image Model").trim();
  const aspectRatio = String(item.aspectRatio || (visualCategory === "Cinematic" ? "16:9" : "4:5")).trim();
  const copyCount = Number(item.copyCount ?? item.usageCount ?? 0);
  const creatorId = String(item.creatorId || item.creator_id || item.userId || "").trim();
  const creatorName = String(item.creatorName || item.creator_name || item.author || "Prompt Bank").trim();
  const creatorEmail = String(item.creatorEmail || item.creator_email || "").trim();
  const createdAt = Number(item.createdAt || item.created_at ? Date.parse(item.createdAt || item.created_at) || item.createdAt : 0);

  return {
    id,
    title,
    category,
    visualCategory,
    folder,
    tags,
    tagline,
    prompt,
    images,
    resultImage,
    mainImage,
    model,
    aspectRatio,
    creatorId,
    creatorName,
    creatorEmail,
    createdAt,
    featuredInSlider: Boolean(item.featuredInSlider ?? item.featured ?? mainImage),
    versions: Array.isArray(item.versions) ? item.versions.slice(0, 5) : [],
    usageCount: Number(item.usageCount || copyCount || 0),
    copyCount,
    lastUsedAt: Number(item.lastUsedAt || 0),
    updatedAt: Number(item.updatedAt || 0),
    testedModel: model,
  };
}

function loadPromptMeta() {
  try {
    const raw = localStorage.getItem(promptMetaStorageKey);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      promptMeta = parsed;
    }
  } catch (_error) {
    promptMeta = {};
  }
}

function savePromptMeta() {
  localStorage.setItem(promptMetaStorageKey, JSON.stringify(promptMeta));
}

function loadAiLaunchers() {
  try {
    const raw = localStorage.getItem(aiLaunchersStorageKey);
    if (!raw) {
      customAiLaunchers = [];
      return;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      customAiLaunchers = [];
      return;
    }
    customAiLaunchers = parsed
      .filter((item) => item && typeof item === "object")
      .map((item) => ({
        id: String(item.id || `custom-${Date.now()}`),
        name: String(item.name || "Custom AI").trim() || "Custom AI",
        symbol: String(item.symbol || "").trim(),
        iconUrl: String(item.iconUrl || "").trim(),
        urlTemplate: String(item.urlTemplate || "").trim(),
        homeUrl: String(item.homeUrl || "").trim(),
        prefillMode: String(item.prefillMode || "url").trim() === "clipboard" ? "clipboard" : "url"
      }))
      .filter((item) => /^https?:\/\//i.test(item.urlTemplate));
  } catch (_error) {
    customAiLaunchers = [];
  }
}

function saveAiLaunchers() {
  localStorage.setItem(aiLaunchersStorageKey, JSON.stringify(customAiLaunchers));
}

function providerSymbol(provider) {
  const custom = String(provider.symbol || "").trim();
  if (custom) return custom.slice(0, 2);
  const name = String(provider.name || "").trim();
  return name ? name.slice(0, 1).toUpperCase() : "?";
}

function fallbackFaviconForTemplate(urlTemplate) {
  try {
    const firstPart = String(urlTemplate || "").split("{{prompt}}")[0] || "";
    const parsed = new URL(firstPart);
    return `https://www.google.com/s2/favicons?domain=${parsed.hostname}&sz=64`;
  } catch (_error) {
    return "";
  }
}

function getAllAiLaunchers() {
  return [...defaultAiLaunchers, ...customAiLaunchers];
}

function buildProviderUrl(urlTemplate, promptText) {
  const encoded = encodeURIComponent(promptText);
  if (urlTemplate.includes("{{prompt}}")) {
    return urlTemplate.replace(/{{prompt}}/g, encoded);
  }
  if (urlTemplate.includes("%s")) {
    return urlTemplate.replace(/%s/g, encoded);
  }
  return urlTemplate + (urlTemplate.includes("?") ? "&q=" : "?q=") + encoded;
}

function providerBaseUrl(provider) {
  if (provider.homeUrl && /^https?:\/\//i.test(provider.homeUrl)) {
    return provider.homeUrl;
  }
  try {
    const parsed = new URL(provider.urlTemplate);
    return `${parsed.origin}${parsed.pathname}`;
  } catch (_error) {
    return provider.urlTemplate;
  }
}

async function copyTextToClipboard(text) {
  if (!text) return false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_error) {
    // Fallback below.
  }
  try {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(temp);
    return Boolean(ok);
  } catch (_error) {
    return false;
  }
}

function getPlaygroundRenderedPrompt() {
  if (!pendingPlaygroundPrompt) return "";
  const input = testInputEl.value.trim();
  const template = pendingPlaygroundPrompt.prompt || "";
  const vars = parsePromptVariables(template);
  const values = { input, user_input: input, query: input };
  vars.forEach((variable) => {
    if (!values[variable.key]) {
      values[variable.key] = input;
    }
  });
  return applyPromptVariables(template, values, vars);
}

async function openPromptInProvider(provider) {
  const content = (testOutputEl.textContent || "").trim();
  const rendered = content && content !== "Type input and click Run Test."
    ? content
    : getPlaygroundRenderedPrompt();
  if (!rendered) {
    testOutputEl.textContent = "Run test first or type input.";
    return;
  }
  const prefillMode = provider.prefillMode === "clipboard" ? "clipboard" : "url";
  const url = prefillMode === "clipboard"
    ? providerBaseUrl(provider)
    : buildProviderUrl(provider.urlTemplate, rendered);
  const copyPromise = prefillMode === "clipboard"
    ? copyTextToClipboard(rendered)
    : Promise.resolve(false);

  const popup = window.open(url, "_blank", "noopener");
  if (!popup) {
    if (testHintEl) {
      testHintEl.textContent = "Popup blocked. Please allow popups for this site.";
    }
    return;
  }

  const copied = await copyPromise;

  if (testHintEl) {
    if (prefillMode === "clipboard") {
      testHintEl.textContent = copied
        ? `${provider.name} opened. Prompt copied, just paste with Ctrl+V.`
        : `${provider.name} opened. Copy blocked, copy prompt manually from below.`;
    } else {
      testHintEl.textContent = `Opened ${provider.name} with current rendered prompt.`;
    }
  }
}

function promptForNewAiLauncher() {
  const name = window.prompt("AI name (example: Claude, Perplexity):", "");
  if (name === null) return;
  const cleanName = String(name).trim();
  if (!cleanName) return;

  const url = window.prompt(
    "AI URL template. Use {{prompt}} where prompt should be inserted.\nExample: https://example.com/?q={{prompt}}",
    "https://"
  );
  if (url === null) return;
  const cleanUrl = String(url).trim();
  if (!/^https?:\/\//i.test(cleanUrl)) {
    window.alert("Please enter a valid URL starting with http:// or https://");
    return;
  }
  let iconUrl = "";
  try {
    const origin = new URL(cleanUrl).origin;
    iconUrl = `${origin}/favicon.ico`;
  } catch (_error) {
    iconUrl = "";
  }

  customAiLaunchers.push({
    id: `custom-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`,
    name: cleanName,
    symbol: cleanName.slice(0, 1).toUpperCase(),
    iconUrl,
    urlTemplate: cleanUrl,
    homeUrl: cleanUrl,
    prefillMode: "url"
  });
  saveAiLaunchers();
  renderAiLaunchers();
}

function removeCustomAiLauncher(id) {
  customAiLaunchers = customAiLaunchers.filter((item) => item.id !== id);
  saveAiLaunchers();
  renderAiLaunchers();
}

function renderAiLaunchers() {
  if (!aiLauncherRowEl) return;
  aiLauncherRowEl.innerHTML = "";
  getAllAiLaunchers().forEach((provider) => {
    const wrap = document.createElement("div");
    wrap.className = "launcher-chip";

    const openBtn = document.createElement("button");
    openBtn.type = "button";
    openBtn.className = "action-btn action-btn-secondary launcher-open-btn";
    const icon = document.createElement("img");
    icon.className = "launcher-icon";
    icon.alt = "";
    const primaryIcon = provider.iconUrl || fallbackFaviconForTemplate(provider.urlTemplate);
    const secondaryIcon = fallbackFaviconForTemplate(provider.urlTemplate);
    icon.src = primaryIcon || "";
    icon.loading = "lazy";
    icon.referrerPolicy = "no-referrer";

    const fallback = document.createElement("span");
    fallback.className = "launcher-fallback";
    fallback.textContent = providerSymbol(provider);
    fallback.hidden = Boolean(provider.iconUrl);

    if (provider.iconUrl) {
      icon.addEventListener("error", () => {
        if (secondaryIcon && icon.src !== secondaryIcon) {
          icon.src = secondaryIcon;
          return;
        }
        icon.hidden = true;
        fallback.hidden = false;
      });
      icon.addEventListener("load", () => {
        icon.hidden = false;
        fallback.hidden = true;
      });
    } else {
      icon.hidden = true;
    }

    openBtn.appendChild(icon);
    openBtn.appendChild(fallback);
    openBtn.setAttribute("data-launcher-open", provider.id);
    openBtn.setAttribute("title", provider.name);
    openBtn.setAttribute("aria-label", provider.name);
    wrap.appendChild(openBtn);

    if (provider.id.startsWith("custom-")) {
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "launcher-remove-btn";
      removeBtn.textContent = "x";
      removeBtn.setAttribute("data-launcher-remove", provider.id);
      removeBtn.setAttribute("aria-label", `Remove ${provider.name}`);
      wrap.appendChild(removeBtn);
    }

    aiLauncherRowEl.appendChild(wrap);
  });

  const newBtn = document.createElement("button");
  newBtn.type = "button";
  newBtn.className = "action-btn launcher-new-btn";
  newBtn.textContent = "+";
  newBtn.setAttribute("title", "Add new AI");
  newBtn.setAttribute("aria-label", "Add new AI");
  newBtn.setAttribute("data-launcher-new", "1");
  aiLauncherRowEl.appendChild(newBtn);
}

function getPromptMeta(id) {
  if (!promptMeta[id]) {
    promptMeta[id] = { pinned: false, favorite: false, lastOpenedAt: 0 };
  }
  return promptMeta[id];
}

function getCategories() {
  return visualCategories;
}

function getFolders() {
  return [...new Set(promptData.map((item) => item.folder || item.category).filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

function getTags() {
  return [...new Set(promptData.flatMap((item) => item.tags || []).filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

function getDisplayImages(item) {
  if (item.images.length) {
    return item.images;
  }
  return item.resultImage || item.mainImage ? [item.resultImage || item.mainImage] : [];
}

function getFeaturedPrompts() {
  return promptData.filter((item) => item.mainImage && item.featuredInSlider);
}

function renderCategories() {
  categoriesEl.innerHTML = "";
  ["All", ...getCategories()].forEach((label) => {
    const button = document.createElement("button");
    button.className = "category-btn" + (selectedCategory === label ? " active" : "");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", () => {
      selectedCategory = label;
      renderCategories();
      renderPromptList();
      showListView();
    });
    categoriesEl.appendChild(button);
  });
}

function getPromptTrendScore(item) {
  const meta = getPromptMeta(item.id);
  const now = Date.now();
  const recentWindowMs = 1000 * 60 * 60 * 24 * 7;
  const recentBoost = item.lastUsedAt && now - item.lastUsedAt <= recentWindowMs ? 3 : 0;
  return Number(item.copyCount || item.usageCount || 0) + (meta.favorite ? 5 : 0) + (meta.pinned ? 4 : 0) + recentBoost;
}

function getFilteredPrompts() {
  const loweredQuery = searchQuery.trim().toLowerCase();
  let visiblePrompts = promptData.filter((item) => {
    const categoryMatch = selectedCategory === "All" || item.category === selectedCategory || item.visualCategory === selectedCategory;
    if (!categoryMatch) return false;
    const folderMatch = !activeFolderFilter || (item.folder || item.category) === activeFolderFilter;
    if (!folderMatch) return false;
    const tagMatch = !activeTagFilter || (item.tags || []).includes(activeTagFilter);
    if (!tagMatch) return false;
    if (!loweredQuery) return true;

    const haystack = [
      item.title,
      item.folder,
      item.visualCategory,
      (item.tags || []).join(" "),
      item.category,
      item.tagline,
      item.model,
      item.prompt
    ].join(" ").toLowerCase();
    return haystack.includes(loweredQuery);
  });

  if (activeQuickFilter === "pinned") {
    visiblePrompts = visiblePrompts.filter((item) => getPromptMeta(item.id).pinned);
  } else if (activeQuickFilter === "favorites") {
    visiblePrompts = visiblePrompts.filter((item) => getPromptMeta(item.id).favorite);
  } else if (activeQuickFilter === "recent") {
    visiblePrompts = visiblePrompts.filter((item) => getPromptMeta(item.id).lastOpenedAt > 0);
  }

  return [...visiblePrompts].sort((a, b) => {
    const aMeta = getPromptMeta(a.id);
    const bMeta = getPromptMeta(b.id);
    const aTrend = getPromptTrendScore(a);
    const bTrend = getPromptTrendScore(b);

    if (activeSortFilter === "trending") {
      return bTrend - aTrend || a.title.localeCompare(b.title);
    }
    if (activeSortFilter === "copied") {
      return Number(b.copyCount || b.usageCount || 0) - Number(a.copyCount || a.usageCount || 0) || a.title.localeCompare(b.title);
    }
    if (activeSortFilter === "updated") {
      return Number(b.updatedAt || b.lastUsedAt || 0) - Number(a.updatedAt || a.lastUsedAt || 0) || a.title.localeCompare(b.title);
    }
    if (activeSortFilter === "az") {
      return a.title.localeCompare(b.title);
    }
    if (activeQuickFilter === "recent") {
      return bMeta.lastOpenedAt - aMeta.lastOpenedAt;
    }
    if (aMeta.pinned !== bMeta.pinned) return aMeta.pinned ? -1 : 1;
    if (aMeta.favorite !== bMeta.favorite) return aMeta.favorite ? -1 : 1;
    return bTrend - aTrend || a.title.localeCompare(b.title);
  });
}

function buildCardMarkers(item, meta) {
  const markers = [];
  if (meta.pinned) markers.push("PINNED");
  if (meta.favorite) markers.push("STARRED");
  if (item.folder) markers.push(`FOLDER: ${item.folder}`);
  if (item.tags?.length) markers.push(`TAGS: ${item.tags.join(", ")}`);
  if (item.testedModel) markers.push(`TESTED: ${item.testedModel}`);
  markers.push(`USED: ${item.usageCount || item.copyCount || 0}`);
  if (item.lastUsedAt) markers.push(`LAST USED: ${new Date(item.lastUsedAt).toLocaleString()}`);
  if (item.updatedAt) markers.push(`UPDATED: ${new Date(item.updatedAt).toLocaleDateString()}`);
  return markers;
}

function createResultCard(item, index) {
  const card = document.createElement("article");
  const meta = getPromptMeta(item.id);
  const displayImage = getDisplayImages(item)[0] || createFallbackPoster(item.category, item.title);
  const isFashion = String(item.category || "").trim().toLowerCase() === "fashion";
  card.className = "result-card merged-card" + (isFashion ? " fashion-result-card" : "");
  card.setAttribute("data-prompt-index", String(index));
  card.classList.toggle("is-selected", selectedPromptIndex === index);
  card.tabIndex = 0;

  const imageWrap = document.createElement("button");
  imageWrap.className = "result-card-media";
  imageWrap.type = "button";
  imageWrap.addEventListener("click", () => showPromptDetails(item.id));

  const image = document.createElement("img");
  image.src = displayImage;
  image.alt = `${item.title} generated result`;
  image.loading = "lazy";
  imageWrap.appendChild(image);

  const overlay = document.createElement("div");
  overlay.className = "result-card-overlay";

  const category = document.createElement("span");
  category.className = "result-chip";
  category.textContent = item.category || item.visualCategory || "Prompt";

  const starBtn = document.createElement("button");
  starBtn.type = "button";
  starBtn.className = "result-save";
  starBtn.textContent = meta.favorite ? "★ Saved" : "☆ Save";
  starBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    meta.favorite = !meta.favorite;
    savePromptMeta();
    renderPromptList();
  });

  overlay.appendChild(category);
  overlay.appendChild(starBtn);
  imageWrap.appendChild(overlay);

  const body = document.createElement("div");
  body.className = "result-card-body";

  const titleRow = document.createElement("div");
  titleRow.className = "result-card-title-row";

  const title = document.createElement("h4");
  title.textContent = item.title;

  const star = document.createElement("span");
  star.className = "prompt-card-star";
  star.textContent = meta.favorite ? "★" : "☆";

  titleRow.appendChild(title);
  titleRow.appendChild(star);

  const text = document.createElement("p");
  text.textContent = item.tagline || (isFashion ? "Tap and try this fashion prompt." : "Open the result to copy the prompt behind it.");

  const metaLine = document.createElement("span");
  metaLine.className = "result-card-meta card-meta";
  metaLine.textContent = buildCardMarkers(item, meta).join(" | ");

  const stats = document.createElement("div");
  stats.className = "result-card-stats";
  const statValues = [
    item.testedModel || item.model || "AI model",
    item.creatorName ? `By ${item.creatorName}` : "",
    item.aspectRatio,
    `${item.usageCount || item.copyCount || 0} uses`
  ].filter(Boolean);
  statValues.forEach((value) => {
    const chip = document.createElement("span");
    chip.textContent = value;
    stats.appendChild(chip);
  });

  const actions = document.createElement("div");
  actions.className = "result-card-actions prompt-card-actions";

  const openBtn = document.createElement("button");
  openBtn.type = "button";
  openBtn.className = "action-btn action-btn-secondary";
  openBtn.textContent = isFashion ? "View Details" : "Open";
  openBtn.addEventListener("click", () => showPromptDetails(item.id));

  const testBtn = document.createElement("button");
  testBtn.type = "button";
  testBtn.className = "action-btn action-btn-secondary";
  testBtn.textContent = "Test Prompt";
  testBtn.addEventListener("click", () => openTestModal(item));

  const sendBtn = document.createElement("button");
  sendBtn.type = "button";
  sendBtn.className = "action-btn";
  sendBtn.textContent = isFashion ? "Try Look Prompt" : "Send";
  sendBtn.addEventListener("click", () => handlePromptSend(item.title, item.prompt));

  actions.appendChild(openBtn);
  actions.appendChild(testBtn);
  actions.appendChild(sendBtn);

  body.appendChild(titleRow);
  body.appendChild(text);
  body.appendChild(metaLine);
  body.appendChild(stats);
  body.appendChild(actions);
  card.appendChild(imageWrap);
  card.appendChild(body);

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter") showPromptDetails(item.id);
  });

  return card;
}
function renderPromptList() {
  promptGridEl.innerHTML = "";
  promptGridEl.classList.remove("fashion-grid");
  promptGridEl.classList.add("visual-masonry");
  const visiblePrompts = getFilteredPrompts();
  renderedPromptIds = visiblePrompts.map((item) => item.id);

  selectedPromptIndex = visiblePrompts.length ? Math.min(selectedPromptIndex, visiblePrompts.length - 1) : -1;
  if (selectedPromptIndex < 0 && visiblePrompts.length) {
    selectedPromptIndex = 0;
  }

  visiblePrompts.forEach((item, index) => {
    promptGridEl.appendChild(createResultCard(item, index));
  });

  if (!visiblePrompts.length) {
    const empty = document.createElement("div");
    empty.className = "empty-results";
    empty.textContent = "No prompts matched your search.";
    promptGridEl.appendChild(empty);
  }
}
function ensureDetailVisualPanel() {
  let panel = document.getElementById("detailVisualPanel");
  if (panel) return panel;

  panel = document.createElement("div");
  panel.id = "detailVisualPanel";
  panel.className = "detail-visual-panel";
  panel.innerHTML = `
    <div class="detail-preview-wrap">
      <img id="detailPreviewImage" alt="Generated result preview" />
    </div>
    <aside class="detail-info-panel">
      <div class="detail-meta-row" id="detailMetaRow"></div>
      <p class="detail-copy-label">Prompt behind this result</p>
    </aside>
  `;
  detailViewEl.insertBefore(panel, detailPromptTextEl);
  panel.querySelector(".detail-info-panel").appendChild(detailPromptTextEl);
  return panel;
}

function ensureSimilarResultsSection() {
  let section = document.getElementById("similarResultsSection");
  if (section) return section;

  section = document.createElement("section");
  section.id = "similarResultsSection";
  section.className = "similar-results-section";
  section.innerHTML = `
    <h3 class="screenshots-title">Similar Results</h3>
    <div class="similar-results-row" id="similarResultsRow"></div>
  `;
  screenshotsRowEl.insertAdjacentElement("afterend", section);
  return section;
}

function renderSimilarPrompts(item) {
  const section = ensureSimilarResultsSection();
  const row = section.querySelector("#similarResultsRow");
  row.innerHTML = "";
  const similar = promptData
    .filter((entry) => entry.id !== item.id && (entry.visualCategory === item.visualCategory || entry.category === item.category))
    .slice(0, 6);

  section.classList.toggle("hidden", !similar.length);
  similar.forEach((entry) => {
    const card = document.createElement("button");
    card.className = "similar-card";
    card.type = "button";
    card.addEventListener("click", () => showPromptDetails(entry.id));

    const img = document.createElement("img");
    img.src = getDisplayImages(entry)[0] || createFallbackPoster(entry.visualCategory || entry.category, entry.title);
    img.alt = `${entry.title} similar result`;
    img.loading = "lazy";

    const label = document.createElement("span");
    label.textContent = entry.title;

    card.appendChild(img);
    card.appendChild(label);
    row.appendChild(card);
  });
}

function showPromptDetails(promptId) {
  const item = promptData.find((entry) => entry.id === promptId);
  if (!item) return;

  currentDetailPrompt = item;
  const itemMeta = getPromptMeta(item.id);
  itemMeta.lastOpenedAt = Date.now();
  savePromptMeta();

  const panel = ensureDetailVisualPanel();
  const preview = panel.querySelector("#detailPreviewImage");
  const metaRow = panel.querySelector("#detailMetaRow");
  const imageSrc = getDisplayImages(item)[0] || createFallbackPoster(item.category, item.title);

  preview.src = imageSrc;
  preview.alt = `${item.title} generated result`;
  metaRow.innerHTML = "";
  [item.category, item.folder, item.testedModel, item.creatorName ? `By ${item.creatorName}` : "", `${item.usageCount || item.copyCount || 0} uses`]
    .filter(Boolean)
    .forEach((label) => {
      const chip = document.createElement("span");
      chip.textContent = label;
      metaRow.appendChild(chip);
    });

  detailTitleEl.textContent = item.title;
  detailTaglineEl.textContent = item.tagline || item.category;
  detailPromptTextEl.textContent = item.prompt;
  togglePinBtn.textContent = itemMeta.pinned ? "Unpin" : "Pin";
  toggleFavoriteBtn.textContent = itemMeta.favorite ? "★ Unstar" : "☆ Star";

  const screenshotsTitle = document.querySelector(".screenshots-title");
  if (screenshotsTitle) screenshotsTitle.textContent = "Response Screenshot Samples";
  screenshotsRowEl.innerHTML = "";
  getDisplayImages(item).slice(0, 5).forEach((src, index) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = `${item.title} sample screenshot ${index + 1}`;
    screenshotsRowEl.appendChild(img);
  });
  renderSimilarPrompts(item);

  copyBtn.setAttribute("data-copy-text", item.prompt);
  saveToPromptTyperBtn.setAttribute("data-prompt-title", item.title);
  saveToPromptTyperBtn.setAttribute("data-prompt-content", item.prompt);
  showDetailView();
}
function showDetailView() {

  imagePromptsViewEl.classList.add("hidden");
  adminViewEl.classList.add("hidden");
  promptsPanelEl.classList.add("hidden");
  detailViewEl.classList.remove("hidden");
  closeAdminBtn.classList.add("hidden");
}

function showListView() {
  if (heroSliderEnabled) {
    heroSectionEl.classList.remove("hidden");
  } else {
    heroSectionEl.classList.add("hidden");
  }
  categoriesTitleEl.classList.remove("hidden");
  categoriesEl.classList.remove("hidden");
  imagePromptsViewEl.classList.add("hidden");
  adminViewEl.classList.add("hidden");
  detailViewEl.classList.add("hidden");
  promptsPanelEl.classList.remove("hidden");
  closeAdminBtn.classList.add("hidden");
  if (window.location.hash === "#admin") {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
}

function showImagePromptView(imageKey) {
  heroSectionEl.classList.add("hidden");
  categoriesTitleEl.classList.add("hidden");
  categoriesEl.classList.add("hidden");
  promptsPanelEl.classList.add("hidden");
  detailViewEl.classList.add("hidden");
  adminViewEl.classList.add("hidden");
  imagePromptsViewEl.classList.remove("hidden");
  closeAdminBtn.classList.add("hidden");

  if (imageKey) {
    const card = imagePromptGridEl.querySelector(`[data-image-key="${imageKey}"]`);
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
}

function showAdminView() {
  if (!currentSessionUser) {
    showToast("Login required to upload prompts.");
    return;
  }
  heroSectionEl.classList.add("hidden");
  categoriesTitleEl.classList.add("hidden");
  categoriesEl.classList.add("hidden");
  promptsPanelEl.classList.add("hidden");
  detailViewEl.classList.add("hidden");
  imagePromptsViewEl.classList.add("hidden");
  adminViewEl.classList.remove("hidden");
  closeAdminBtn.classList.remove("hidden");
  window.location.hash = "admin";
}

function updateSearchUi() {
  searchClearBtn.classList.toggle("hidden", !searchQuery.trim());
}

const categoryShowcaseMeta = {
  "app development": {
    outcome: "From idea to build-ready feature spec",
    chips: ["Flow", "APIs", "Acceptance"]
  },
  "education": {
    outcome: "Study faster with structured plans",
    chips: ["Roadmap", "Revision", "Mock"]
  },
  "learning mastery": {
    outcome: "Beginner-to-advanced path clarity",
    chips: ["Levels", "Practice", "Checklist"]
  },
  "code learning": {
    outcome: "Understand code with guided dry runs",
    chips: ["Trace", "Explain", "Debug"]
  },
  "content writing": {
    outcome: "Generate publish-ready writing structure",
    chips: ["SEO", "Hooks", "CTA"]
  },
  "filmmaking": {
    outcome: "Build cinematic script structure quickly",
    chips: ["Acts", "Scenes", "Dialogue"]
  },
  "fashion": {
    outcome: "Style prompt ideas with visual impact",
    chips: ["Look", "Mood", "Outfit"]
  }
};

function getCategoryMeta(category, fallbackText = "") {
  const key = String(category || "").trim().toLowerCase();
  const preset = categoryShowcaseMeta[key];
  if (preset) return preset;
  return {
    outcome: fallbackText || "Category-ready prompt collection",
    chips: ["Template", "Practical", "Ready"]
  };
}

function createFallbackPoster(category, title) {
  const safeCategory = String(category || "General").slice(0, 28);
  const safeTitle = String(title || "Prompt Showcase").slice(0, 56);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1080 1920'>
    <defs>
      <linearGradient id='bg' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0%' stop-color='#130b1f'/>
        <stop offset='45%' stop-color='#2f0c12'/>
        <stop offset='100%' stop-color='#090a0f'/>
      </linearGradient>
      <linearGradient id='line' x1='0' y1='0' x2='1' y2='0'>
        <stop offset='0%' stop-color='#ff7a00'/>
        <stop offset='100%' stop-color='#e50914'/>
      </linearGradient>
    </defs>
    <rect width='1080' height='1920' fill='url(#bg)'/>
    <circle cx='820' cy='320' r='280' fill='rgba(229,9,20,0.22)'/>
    <circle cx='260' cy='1460' r='240' fill='rgba(255,123,0,0.16)'/>
    <rect x='110' y='130' width='860' height='8' rx='4' fill='url(#line)'/>
    <text x='110' y='280' fill='#ffd3a6' font-size='44' font-family='Segoe UI, Arial, sans-serif' letter-spacing='7'>${safeCategory.toUpperCase()}</text>
    <text x='110' y='390' fill='#f2f2f2' font-size='86' font-family='Segoe UI, Arial, sans-serif' font-weight='700'>PROMPT</text>
    <text x='110' y='485' fill='#f2f2f2' font-size='86' font-family='Segoe UI, Arial, sans-serif' font-weight='700'>SHOWCASE</text>
    <text x='110' y='620' fill='rgba(255,255,255,0.88)' font-size='40' font-family='Segoe UI, Arial, sans-serif'>${safeTitle}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function pickHeroSlidesByCategory() {
  return getFeaturedPrompts()
    .slice(0, 5)
    .map((item) => {
      const meta = getCategoryMeta(item.category, item.tagline || "");
      const coverSrc = item.mainImage || createFallbackPoster(item.category, item.title);
      return {
        key: item.id,
        src: coverSrc,
        alt: `${item.category} showcase`,
        kicker: item.category,
        title: item.title,
        description: item.tagline || meta.outcome,
        chips: meta.chips,
        prompt: item.prompt,
      };
    });
}

function ensureHeroSeedPrompts() {
  const seedPrompts = fallbackPromptData
    .filter((item) => item.featuredInSlider && item.images?.length)
    .slice(-5);
  const byId = new Map(promptData.map((item) => [item.id, item]));
  let changed = false;

  seedPrompts.forEach((seed) => {
    const existing = byId.get(seed.id);
    if (existing) {
      if (!existing.mainImage || !existing.featuredInSlider) {
        existing.mainImage = seed.images[0];
        existing.images = existing.images?.length ? existing.images : [seed.images[0]];
        existing.featuredInSlider = true;
        changed = true;
      }
      return;
    }
    promptData.unshift(normalizePrompt(seed, promptData.length));
    changed = true;
  });

  return changed;
}

function renderImagePromptCards() {
  imagePromptGridEl.innerHTML = "";
  sliderImagePrompts.forEach((item) => {
    const card = document.createElement("div");
    card.className = "orange-box image-prompt-card";
    card.setAttribute("data-image-key", item.key);

    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.alt;

    const text = document.createElement("p");
    text.className = "image-prompt-text";
    text.textContent = item.promptPreview;

    const copyButton = document.createElement("button");
    copyButton.className = "action-btn";
    copyButton.type = "button";
    copyButton.textContent = "Copy Prompt";
    copyButton.setAttribute("data-copy-image-prompt", item.prompt);

    const saveButton = document.createElement("button");
    saveButton.className = "action-btn action-btn-secondary";
    saveButton.type = "button";
    saveButton.textContent = "Save to PromptTyper";
    saveButton.setAttribute("data-save-title", item.title);
    saveButton.setAttribute("data-save-content", item.prompt);

    const testButton = document.createElement("button");
    testButton.className = "action-btn action-btn-secondary";
    testButton.type = "button";
    testButton.textContent = "Test Prompt";
    testButton.setAttribute("data-test-title", item.title);
    testButton.setAttribute("data-test-content", item.prompt);

    card.appendChild(img);
    card.appendChild(text);
    card.appendChild(copyButton);
    card.appendChild(saveButton);
    card.appendChild(testButton);
    imagePromptGridEl.appendChild(card);
  });
}

function renderAdminList() {
  adminListEl.innerHTML = "";
  const isAdmin = String(currentSessionUser?.role || "user") === "admin";
  const visibleItems = isAdmin ? promptData : promptData.filter((item) => canManagePrompt(item));
  visibleItems.forEach((item) => {
    const article = document.createElement("article");
    article.className = "admin-item";

    const title = document.createElement("h4");
    title.textContent = item.title;

    const info = document.createElement("p");
    info.textContent = item.tagline || item.category || "No tagline";

    const meta = document.createElement("div");
    meta.className = "admin-item-meta";
    const ownerText = item.creatorName ? ` | Creator: ${item.creatorName}` : "";
    meta.textContent = (item.mainImage
      ? item.featuredInSlider ? "Image attached | Slider enabled" : "Image attached | List only"
      : "No image | List only") + ownerText;

    const actions = document.createElement("div");
    actions.className = "admin-item-actions";

    const editBtn = document.createElement("button");
    editBtn.className = "action-btn action-btn-secondary";
    editBtn.type = "button";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => loadPromptIntoAdmin(item.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "action-btn action-btn-secondary";
    deleteBtn.type = "button";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deletePrompt(item.id));

    if (canManagePrompt(item)) {
      actions.appendChild(editBtn);
      actions.appendChild(deleteBtn);
    }
    article.appendChild(title);
    article.appendChild(info);
    article.appendChild(meta);
    article.appendChild(actions);
    adminListEl.appendChild(article);
  });
  if (!visibleItems.length) {
    const empty = document.createElement("article");
    empty.className = "admin-item";
    empty.textContent = "No uploads yet.";
    adminListEl.appendChild(empty);
  }
}

function renderAll() {
  renderCategories();
  renderQuickFilters();
  renderOrganizationFilters();
  renderPromptList();
  renderAdminList();
  setupHeroSlider();
}

function renderQuickFilters() {
  if (!quickFiltersEl) return;
  const buttons = quickFiltersEl.querySelectorAll("button[data-quick-filter]");
  buttons.forEach((button) => {
    const isActive = button.getAttribute("data-quick-filter") === activeQuickFilter;
    button.classList.toggle("active", isActive);
  });
}

function renderOrganizationFilters() {
  if (!folderFilterEl || !tagFilterEl) return;
  const folders = getFolders();
  const tags = getTags();

  folderFilterEl.innerHTML = `<option value="">All folders</option>${folders
    .map((folder) => `<option value="${folder}">${folder}</option>`).join("")}`;
  tagFilterEl.innerHTML = `<option value="">All tags</option>${tags
    .map((tag) => `<option value="${tag}">${tag}</option>`).join("")}`;

  folderFilterEl.value = activeFolderFilter;
  tagFilterEl.value = activeTagFilter;
  if (sortFilterEl) {
    sortFilterEl.value = activeSortFilter;
  }
}

async function fetchWithTimeout(url, options = {}, timeoutMs = netTimeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function checkPromptTyperBridge() {
  try {
    const response = await fetchWithTimeout(`${promptTyperBridgeUrl}/health`);
    if (!response.ok) {
      throw new Error("offline");
    }
    bridgeStatusEl.textContent = "PromptTyper connection: active";
    bridgeStatusEl.classList.add("is-online");
    return true;
  } catch (_error) {
    bridgeStatusEl.textContent = "PromptTyper connection: app not running";
    bridgeStatusEl.classList.remove("is-online");
    return false;
  }
}

function mapCloudPrompt(row) {
  return normalizePrompt({
    id: row.id,
    title: row.title,
    category: row.category,
    folder: row.folder || row.category,
    tags: row.tags || [],
    tagline: row.description || "",
    prompt: row.prompt_content,
    mainImage: row.preview_image_url || "",
    images: row.preview_image_url ? [row.preview_image_url] : [],
    featuredInSlider: row.featured,
    testedModel: row.tested_model || "",
    aspectRatio: row.aspect_ratio || "",
    usageCount: row.usage_count || 0,
    copyCount: row.copy_count || row.usage_count || 0,
    creatorId: row.creator_id,
    creatorName: row.creator_name,
    creatorEmail: row.creator_email,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  }, 0);
}

function promptToCloudRow(item) {
  return {
    id: item.id,
    title: item.title,
    description: item.tagline || "",
    prompt_content: item.prompt,
    category: item.category || item.visualCategory || "Cinematic",
    folder: item.folder || item.category || "",
    tags: item.tags || [],
    preview_image_url: item.mainImage || item.resultImage || "",
    featured: Boolean(item.featuredInSlider),
    tested_model: item.testedModel || item.model || "",
    aspect_ratio: item.aspectRatio || "",
    usage_count: Number(item.usageCount || 0),
    copy_count: Number(item.copyCount || item.usageCount || 0),
    creator_id: item.creatorId || currentSessionUser?.id,
    creator_name: item.creatorName || currentSessionUser?.fullName || "User",
    creator_email: item.creatorEmail || currentSessionUser?.email || "",
    updated_at: new Date().toISOString()
  };
}

async function uploadPromptImageToCloud(file, promptId) {
  const cloud = getCloudClient();
  if (!cloud || !file) return "";
  const ext = String(file.name || "png").split(".").pop() || "png";
  const path = `${currentSessionUser.id}/${promptId}-${Date.now()}.${ext}`;
  const { error } = await cloud.storage
    .from(promptImageBucket)
    .upload(path, file, { cacheControl: "3600", upsert: true });
  if (error) throw new Error(error.message || "Image upload failed.");
  const { data } = cloud.storage.from(promptImageBucket).getPublicUrl(path);
  return data.publicUrl || "";
}

async function loadPromptLibrary() {
  const cloud = getCloudClient();
  if (cloud) {
    try {
      const { data, error } = await cloud
        .from("prompts")
        .select("*")
        .order("updated_at", { ascending: false });
      if (error) throw error;
      promptData = Array.isArray(data) && data.length
        ? data.map(mapCloudPrompt)
        : fallbackPromptData.map(normalizePrompt);
      localStorage.setItem(promptLibraryCacheKey, JSON.stringify(promptData));
      return;
    } catch (error) {
      showToast(`Cloud feed unavailable: ${error.message || "using local data"}`);
    }
  }

  try {
    const cachedRaw = localStorage.getItem(promptLibraryCacheKey);
    const cached = cachedRaw ? JSON.parse(cachedRaw) : null;
    if (Array.isArray(cached) && cached.length) {
      promptData = cached.map(normalizePrompt);
      return;
    }
  } catch (_cacheError) {
    // continue to bridge/fallback load path
  }

  try {
    const response = await fetchWithTimeout(`${promptTyperBridgeUrl}/prompt-bank-data`);
    if (!response.ok) {
      throw new Error("No saved prompt bank data");
    }
    const payload = await response.json();
    if (!payload.ok || !Array.isArray(payload.prompts)) {
      throw new Error("Invalid prompt bank payload");
    }
    promptData = payload.prompts.map(normalizePrompt);
    localStorage.setItem(promptLibraryCacheKey, JSON.stringify(promptData));
  } catch (_error) {
    promptData = fallbackPromptData.map(normalizePrompt);
    localStorage.setItem(promptLibraryCacheKey, JSON.stringify(promptData));
  }
}

function restoreMissingFallbackPrompts() {
  const existing = new Set(promptData.map((item) => item.id));
  let added = 0;

  fallbackPromptData.forEach((rawItem) => {
    if (existing.has(rawItem.id)) return;
    const normalized = normalizePrompt(rawItem, promptData.length + added);
    promptData.push(normalized);
    existing.add(normalized.id);
    added += 1;
  });

  return added;
}

function removeWeakAndDuplicatePrompts() {
  const demoIds = new Set([
    "one-day-problem-solving",
    "exam-preparation",
    "short-film-script",
    "app-feature-spec",
    "seo-blog-outline",
    "code-explainer-dry-run",
    "expert-learning-roadmap",
    "cinematic-song-lyrics-generator",
    "concept-identification-only-1",
    "concept-identification-only-2",
    "deep-structured-topic-mastery",
    "hero-startup-launch-strategy",
    "hero-cinematic-brand-story",
    "hero-fashion-lookbook-ai",
    "hero-ai-agent-design",
    "hero-developer-productivity-stack",
    "hero-developer-productivity"
  ]);
  const filtered = promptData.filter((item) => !demoIds.has(item.id));
  const seen = new Set();
  const deduped = [];
  filtered.forEach((item) => {
    const key = String(item.id || item.sourceUrl || item.title || "").trim().toLowerCase();
    if (key && seen.has(key)) return;
    if (key) seen.add(key);
    deduped.push(item);
  });
  const changed = deduped.length !== promptData.length;
  if (changed) {
    promptData = deduped;
  }
  return changed;
}

function ensureExpandedPromptCatalog() {
  const appliedVersion = localStorage.getItem(promptCatalogVersionKey);
  if (appliedVersion === promptCatalogVersion) {
    return false;
  }

  const existingIds = new Set(promptData.map((item) => item.id));
  let changed = false;
  expansionPromptData.forEach((raw, index) => {
    if (existingIds.has(raw.id)) return;
    promptData.push(normalizePrompt(raw, promptData.length + index));
    existingIds.add(raw.id);
    changed = true;
  });

  if (removeWeakAndDuplicatePrompts()) {
    changed = true;
  }

  localStorage.setItem(promptCatalogVersionKey, promptCatalogVersion);
  return changed;
}

async function savePromptLibrary() {
  const cloud = getCloudClient();
  if (cloud) {
    try {
      const rows = promptData
        .filter((item) => item.creatorId)
        .map(promptToCloudRow);
      if (rows.length) {
        const { error } = await cloud.from("prompts").upsert(rows, { onConflict: "id" });
        if (error) throw error;
      }
      localStorage.setItem(promptLibraryCacheKey, JSON.stringify(promptData));
      return { bridgeSaved: true, localSaved: true, cloudSaved: true };
    } catch (error) {
      throw new Error(error.message || "Cloud save failed.");
    }
  }

  const requestBody = JSON.stringify({ prompts: promptData });
  let bridgeSaved = false;
  let bridgeError = "";
  let localSaved = false;

  try {
    const response = await fetchWithTimeout(
      `${promptTyperBridgeUrl}/prompt-bank-data`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: requestBody
      },
      30000
    );

    const payload = await response.json().catch(() => ({}));
    if (!response.ok || payload.ok === false) {
      throw new Error(payload.error || "Could not save Prompt Bank");
    }
    bridgeSaved = true;
  } catch (error) {
    bridgeError = String(error?.message || "Could not reach PromptTyper bridge");
  }

  try {
    localStorage.setItem(promptLibraryCacheKey, JSON.stringify(promptData));
    localSaved = true;
  } catch (_cacheError) {
    if (!bridgeSaved) {
      throw new Error(`${bridgeError || "Save failed"} (local backup also failed: storage full)`);
    }
  }

  if (!bridgeSaved && !localSaved) {
    throw new Error(bridgeError || "Could not save Prompt Bank");
  }

  return { bridgeSaved, localSaved };
}

async function sendPromptToPromptTyper(title, content, source) {
  const response = await fetchWithTimeout(`${promptTyperBridgeUrl}/import-prompt`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content, source })
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload.ok === false) {
    throw new Error(payload.error || "PromptTyper import failed");
  }
}

function parsePromptVariables(template) {
  const found = [];
  const seen = new Set();
  const doubleBraces = /{{\s*([a-zA-Z0-9_]+)\s*}}/g;
  const labeled = /{([a-zA-Z0-9_]+):([^}]+)}/g;
  const bracketed = /\[([^\]]+)\]/g;
  let match;

  while ((match = doubleBraces.exec(template)) !== null) {
    const key = match[1];
    if (seen.has(key)) continue;
    seen.add(key);
    found.push({ key, label: key, token: match[0], type: "double" });
  }

  while ((match = labeled.exec(template)) !== null) {
    const key = match[1];
    const label = String(match[2] || key).trim();
    if (seen.has(key)) continue;
    seen.add(key);
    found.push({ key, label, token: match[0], type: "labeled" });
  }

  while ((match = bracketed.exec(template)) !== null) {
    const label = String(match[1] || "").trim();
    if (!label) continue;
    const baseKey = slugify(label).replace(/-/g, "_") || `var_${found.length + 1}`;
    let key = baseKey;
    let suffix = 2;
    while (seen.has(key)) {
      key = `${baseKey}_${suffix}`;
      suffix += 1;
    }
    seen.add(key);
    found.push({ key, label, token: match[0], type: "bracket" });
  }

  return found;
}

function applyPromptVariables(template, values, vars = []) {
  let output = String(template || "");
  Object.entries(values).forEach(([key, value]) => {
    const safeValue = String(value ?? "");
    const reDouble = new RegExp(`{{\\s*${key}\\s*}}`, "g");
    const reLabeled = new RegExp(`{${key}:[^}]+}`, "g");
    output = output.replace(reDouble, safeValue).replace(reLabeled, safeValue);
  });
  vars.forEach((variable) => {
    if (variable.type !== "bracket") return;
    const replacement = String(values[variable.key] ?? "");
    output = output.split(variable.token).join(replacement);
  });
  return output;
}

function closeVariablesModal() {
  pendingVariableSubmission = null;
  variablesFormEl.innerHTML = "";
  variablesModalEl.classList.add("hidden");
}

function openVariablesModal(title, template, onSubmit) {
  const vars = parsePromptVariables(template);
  if (!vars.length) {
    onSubmit(template);
    return;
  }

  pendingVariableSubmission = { title, template, onSubmit, vars };
  variablesHelpEl.textContent = `Template "${title}" has ${vars.length} variable(s). Fill and continue.`;
  variablesFormEl.innerHTML = "";
  vars.forEach((variable) => {
    const wrap = document.createElement("label");
    wrap.className = "modal-field";
    const label = document.createElement("span");
    label.textContent = variable.label;
    const input = document.createElement("input");
    input.type = "text";
    input.className = "admin-input";
    input.setAttribute("data-variable-key", variable.key);
    input.placeholder = `Enter ${variable.label}`;
    wrap.appendChild(label);
    wrap.appendChild(input);
    variablesFormEl.appendChild(wrap);
  });
  variablesModalEl.classList.remove("hidden");
  const first = variablesFormEl.querySelector("input[data-variable-key]");
  if (first) first.focus();
}

async function handlePromptSend(title, template, source = "Prompt Bank", button = null) {
  const oldText = button?.textContent || saveToPromptTyperBtn.textContent;
  if (button) button.textContent = "Opening...";
  else saveToPromptTyperBtn.textContent = "Opening...";

  openVariablesModal(title, template, async (filledPrompt) => {
    try {
      await sendPromptToPromptTyper(title, filledPrompt, source);
      if (button) button.textContent = "Opened in PromptTyper";
      else saveToPromptTyperBtn.textContent = "Opened in PromptTyper";
      const prompt = promptData.find((entry) => entry.title === title && entry.prompt === template);
      if (prompt) {
        prompt.usageCount = Number(prompt.usageCount || 0) + 1;
        prompt.lastUsedAt = Date.now();
        await savePromptLibrary().catch(() => {});
        renderPromptList();
      }
    } catch (_error) {
      if (button) button.textContent = "PromptTyper Offline";
      else saveToPromptTyperBtn.textContent = "PromptTyper Offline";
    } finally {
      await checkPromptTyperBridge();
      setTimeout(() => {
        if (button) button.textContent = oldText;
        else saveToPromptTyperBtn.textContent = oldText;
      }, 1600);
    }
  });
}

function openTestModal(promptItem) {
  pendingPlaygroundPrompt = promptItem;
  testModalTitleEl.textContent = `Test Prompt: ${promptItem.title}`;
  testInputEl.value = "";
  testOutputEl.textContent = "Type input and click Run Test.";
  if (testHintEl) {
    testHintEl.textContent = "Tip: click any AI button to open with current rendered prompt.";
  }
  renderAiLaunchers();
  testModalEl.classList.remove("hidden");
  testInputEl.focus();
}

function loadPromptIntoAdmin(promptId) {
  const item = promptData.find((entry) => entry.id === promptId);
  if (!item) return;

  adminPromptIdEl.value = item.id;
  adminTitleEl.value = item.title;
  adminCategoryEl.value = item.category;
  adminFolderEl.value = item.folder || item.category || "";
  adminTagsEl.value = (item.tags || []).join(", ");
  adminTaglineEl.value = item.tagline;
  adminPromptEl.value = item.prompt;
  adminFeaturedEl.checked = Boolean(item.mainImage && item.featuredInSlider);
  adminImageEl.value = "";
  pendingAdminImageData = "";
  editingExistingImage = item.mainImage || "";
  updateAdminPreview(item.mainImage || "");
  adminStatusEl.textContent = `Editing "${item.title}"`;
  showAdminView();
}

function resetAdminForm() {
  adminForm.reset();
  adminPromptIdEl.value = "";
  pendingAdminImageData = "";
  editingExistingImage = "";
  adminFeaturedEl.checked = false;
  adminFolderEl.value = "";
  adminTagsEl.value = "";
  adminStatusEl.textContent = "";
  updateAdminPreview("");
}

function updateAdminPreview(src) {
  if (!src) {
    adminImagePreviewWrapEl.classList.add("hidden");
    adminImagePreviewEl.removeAttribute("src");
    return;
  }
  adminImagePreviewWrapEl.classList.remove("hidden");
  adminImagePreviewEl.src = src;
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.readAsDataURL(file);
  });
}

async function deletePrompt(promptId) {
  const item = promptData.find((entry) => entry.id === promptId);
  if (!item) return;
  if (!window.confirm(`Delete "${item.title}"?`)) return;

  promptData = promptData.filter((entry) => entry.id !== promptId);
  delete promptMeta[promptId];
  savePromptMeta();
  try {
    await savePromptLibrary();
    renderAll();
    resetAdminForm();
    adminStatusEl.textContent = "Prompt deleted.";
  } catch (error) {
    adminStatusEl.textContent = error.message;
  }
}

function setupHeroSlider() {
  if (!heroSliderEnabled) {
    featuredHeroSlides = [];
    sliderImagePrompts = [];
    renderImagePromptCards();
    heroSectionEl.classList.add("hidden");
    return;
  }

  featuredHeroSlides = pickHeroSlidesByCategory();

  sliderImagePrompts = featuredHeroSlides.map((slide) => ({
    key: slide.key,
    src: slide.src,
    alt: slide.alt,
    title: slide.title,
    prompt: slide.prompt,
    promptPreview: slide.prompt.replace(/\s+/g, " ").trim()
  }));
  renderImagePromptCards();

  heroTrackEl.innerHTML = "";
  heroDotsEl.innerHTML = "";

  if (!featuredHeroSlides.length) {
    heroKickerEl.textContent = "Prompt Library";
    heroHeadlineEl.textContent = "Add an image in Admin to show a prompt in the top slider";
    heroDescriptionEl.textContent = "Text-only prompts still appear in the main list below.";
    return;
  }

  const slidesWithClones = [
    featuredHeroSlides[featuredHeroSlides.length - 1],
    ...featuredHeroSlides,
    featuredHeroSlides[0]
  ];

  slidesWithClones.forEach((slide, index) => {
    const article = document.createElement("article");
    article.className = "hero-slide";
    article.tabIndex = 0;
    article.setAttribute("data-image-key", slide.key);
    article.setAttribute("data-slide-index", String(index));

    const img = document.createElement("img");
    img.src = slide.src;
    img.alt = slide.alt;

    const content = document.createElement("div");
    content.className = "hero-slide-content";

    const kicker = document.createElement("p");
    kicker.className = "hero-slide-tag";
    kicker.textContent = slide.kicker;

    const title = document.createElement("h3");
    title.className = "hero-slide-title";
    title.textContent = slide.title;

    const text = document.createElement("p");
    text.className = "hero-slide-text";
    text.textContent = slide.description;

    const chipRow = document.createElement("div");
    chipRow.className = "hero-slide-chips";
    (slide.chips || []).forEach((chipText) => {
      const chip = document.createElement("span");
      chip.className = "hero-slide-chip";
      chip.textContent = chipText;
      chipRow.appendChild(chip);
    });

    content.appendChild(kicker);
    content.appendChild(title);
    content.appendChild(text);
    content.appendChild(chipRow);
    article.appendChild(img);
    article.appendChild(content);
    heroTrackEl.appendChild(article);
  });

  featuredHeroSlides.forEach((_slide, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "hero-dot";
    dot.addEventListener("click", () => goToSlide(index + 1));
    heroDotsEl.appendChild(dot);
  });

  const slides = Array.from(heroTrackEl.children);
  const dots = Array.from(heroDotsEl.children);
  const slideDuration = 620;
  const autoDelay = 3800;
  let currentIndex = 1;
  let autoTimer = null;

  function getSlideStep() {
    const activeSlide = slides[currentIndex];
    if (!activeSlide) return 0;
    const gap = parseFloat(window.getComputedStyle(heroTrackEl).gap) || 0;
    return activeSlide.offsetWidth + gap;
  }

  function syncActiveVisuals() {
    const realIndex = (currentIndex - 1 + featuredHeroSlides.length) % featuredHeroSlides.length;
    const active = featuredHeroSlides[realIndex];
    if (!active) return;

    slides.forEach((slide, idx) => slide.classList.toggle("is-active", idx === currentIndex));
    dots.forEach((dot, idx) => dot.classList.toggle("active", idx === realIndex));
    heroKickerEl.textContent = active.kicker;
    heroHeadlineEl.textContent = active.title;
    heroDescriptionEl.textContent = active.description;
    heroOpenBtn.setAttribute("data-image-key", active.key);
  }

  function applyTransform(animate = true) {
    const step = getSlideStep();
    if (!step) return;
    const viewport = heroTrackEl.parentElement;
    const viewportWidth = viewport.clientWidth;
    const activeSlide = slides[currentIndex];
    const slideWidth = activeSlide.offsetWidth;
    const offset = (viewportWidth - slideWidth) / 2;
    heroTrackEl.style.transition = animate ? `transform ${slideDuration}ms ease` : "none";
    heroTrackEl.style.transform = `translateX(${offset - currentIndex * step}px)`;
    syncActiveVisuals();
  }

  function scheduleAuto() {
    window.clearTimeout(autoTimer);
    autoTimer = window.setTimeout(() => goToSlide(currentIndex + 1), autoDelay);
  }

  function goToSlide(index, animate = true) {
    currentIndex = index;
    applyTransform(animate);
    scheduleAuto();
  }

  heroTrackEl.ontransitionend = () => {
    if (currentIndex === 0) {
      currentIndex = featuredHeroSlides.length;
      applyTransform(false);
    } else if (currentIndex === slides.length - 1) {
      currentIndex = 1;
      applyTransform(false);
    }
    syncActiveVisuals();
  };

  heroPrevBtn.onclick = () => goToSlide(currentIndex - 1);
  heroNextBtn.onclick = () => goToSlide(currentIndex + 1);
  heroOpenBtn.onclick = () => showImagePromptView(heroOpenBtn.getAttribute("data-image-key"));
  heroBrowseBtn.onclick = () => document.getElementById("categoriesTitle").scrollIntoView({ behavior: "smooth", block: "start" });

  heroTrackEl.onclick = (event) => {
    const slide = event.target.closest(".hero-slide[data-image-key]");
    if (slide) {
      showImagePromptView(slide.getAttribute("data-image-key"));
    }
  };

  heroTrackEl.onkeydown = (event) => {
    const slide = event.target.closest(".hero-slide[data-image-key]");
    if (!slide) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showImagePromptView(slide.getAttribute("data-image-key"));
    }
  };

  goToSlide(1, false);
}

copyBtn.addEventListener("click", () => {
  const text = copyBtn.getAttribute("data-copy-text") || "";
  copyTextToClipboard(text).then((copied) => {
    if (copied && currentDetailPrompt) {
      currentDetailPrompt.copyCount = Number(currentDetailPrompt.copyCount || currentDetailPrompt.usageCount || 0) + 1;
      currentDetailPrompt.usageCount = currentDetailPrompt.copyCount;
      savePromptLibrary().catch(() => {});
    }
    const oldText = copyBtn.textContent;
    copyBtn.textContent = copied ? "Copied" : "Copy Failed";
    renderPromptList();
    setTimeout(() => {
      copyBtn.textContent = oldText;
    }, 1400);
  });
});

saveToPromptTyperBtn.addEventListener("click", async () => {
  const title = saveToPromptTyperBtn.getAttribute("data-prompt-title") || currentDetailPrompt?.title || "Imported Prompt";
  const content = saveToPromptTyperBtn.getAttribute("data-prompt-content") || currentDetailPrompt?.prompt || "";
  await handlePromptSend(title, content, "Prompt Bank", null);
});

detailTestBtn?.addEventListener("click", () => {
  if (!currentDetailPrompt) return;
  openTestModal(currentDetailPrompt);
});

togglePinBtn.addEventListener("click", () => {
  if (!currentDetailPrompt) return;
  const meta = getPromptMeta(currentDetailPrompt.id);
  meta.pinned = !meta.pinned;
  savePromptMeta();
  togglePinBtn.textContent = meta.pinned ? "Unpin" : "Pin";
  renderPromptList();
});

toggleFavoriteBtn.addEventListener("click", () => {
  if (!currentDetailPrompt) return;
  const meta = getPromptMeta(currentDetailPrompt.id);
  meta.favorite = !meta.favorite;
  savePromptMeta();
  toggleFavoriteBtn.textContent = meta.favorite ? "★ Unstar" : "☆ Star";
  renderPromptList();
});

backBtn.addEventListener("click", showListView);
imageBackBtn.addEventListener("click", showListView);
openAdminBtn.addEventListener("click", showAdminView);
closeAdminBtn.addEventListener("click", showListView);
adminResetBtn.addEventListener("click", resetAdminForm);
logoutBtnEl?.addEventListener("click", () => {
  if (!window.PromptBankAuth) return;
  window.PromptBankAuth.logout();
  window.location.href = window.PromptBankAuth.appPath("login/index.html");
});
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
});
searchInputEl.addEventListener("input", () => {
  searchQuery = searchInputEl.value;
  updateSearchUi();
  renderPromptList();
});
searchClearBtn.addEventListener("click", () => {
  searchQuery = "";
  searchInputEl.value = "";
  updateSearchUi();
  renderPromptList();
  searchInputEl.focus();
});

quickFiltersEl.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-quick-filter]");
  if (!button) return;
  activeQuickFilter = button.getAttribute("data-quick-filter") || "all";
  renderQuickFilters();
  renderPromptList();
});

folderFilterEl?.addEventListener("change", () => {
  activeFolderFilter = folderFilterEl.value;
  renderPromptList();
});

tagFilterEl?.addEventListener("change", () => {
  activeTagFilter = tagFilterEl.value;
  renderPromptList();
});

sortFilterEl?.addEventListener("change", () => {
  activeSortFilter = sortFilterEl.value || "smart";
  renderPromptList();
});

variablesCancelBtn?.addEventListener("click", closeVariablesModal);
variablesSubmitBtn?.addEventListener("click", () => {
  if (!pendingVariableSubmission) return;
  const values = {};
  pendingVariableSubmission.vars.forEach((variable) => {
    const input = variablesFormEl.querySelector(`[data-variable-key="${variable.key}"]`);
    values[variable.key] = input ? input.value : "";
  });
  const filled = applyPromptVariables(
    pendingVariableSubmission.template,
    values,
    pendingVariableSubmission.vars
  );
  const submit = pendingVariableSubmission.onSubmit;
  closeVariablesModal();
  submit(filled);
});

testCloseBtn?.addEventListener("click", () => {
  pendingPlaygroundPrompt = null;
  testModalEl.classList.add("hidden");
  if (testHintEl) {
    testHintEl.textContent = "Tip: click any AI button to open with current rendered prompt.";
  }
});

testRunBtn?.addEventListener("click", () => {
  if (!pendingPlaygroundPrompt) return;
  const rendered = getPlaygroundRenderedPrompt();
  testOutputEl.textContent = rendered || "No prompt to test.";
});

aiLauncherRowEl?.addEventListener("click", (event) => {
  const newBtn = event.target.closest("[data-launcher-new]");
  if (newBtn) {
    promptForNewAiLauncher();
    return;
  }

  const removeBtn = event.target.closest("[data-launcher-remove]");
  if (removeBtn) {
    const id = removeBtn.getAttribute("data-launcher-remove");
    if (id) removeCustomAiLauncher(id);
    return;
  }

  const openBtn = event.target.closest("[data-launcher-open]");
  if (!openBtn) return;
  const id = openBtn.getAttribute("data-launcher-open");
  const provider = getAllAiLaunchers().find((item) => item.id === id);
  if (!provider) return;
  openPromptInProvider(provider);
});

exportPromptsBtn?.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify({ prompts: promptData, exportedAt: Date.now() }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `prompt-bank-export-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});

importPromptsBtn?.addEventListener("click", () => importPromptsFile?.click());
importPromptsFile?.addEventListener("change", async () => {
  const [file] = importPromptsFile.files || [];
  if (!file) return;
  try {
    const text = await file.text();
    const payload = JSON.parse(text);
    const incoming = Array.isArray(payload) ? payload : payload.prompts;
    if (!Array.isArray(incoming)) throw new Error("Invalid import file.");
    promptData = incoming.map(normalizePrompt);
    await savePromptLibrary();
    renderAll();
    adminStatusEl.textContent = "Import successful.";
  } catch (error) {
    adminStatusEl.textContent = error.message || "Import failed.";
  } finally {
    importPromptsFile.value = "";
  }
});

adminImageEl.addEventListener("change", async () => {
  const [file] = adminImageEl.files || [];
  if (!file) {
    pendingAdminImageData = "";
    updateAdminPreview(editingExistingImage);
    return;
  }
  if (!String(file.type || "").startsWith("image/")) {
    pendingAdminImageData = "";
    adminImageEl.value = "";
    adminStatusEl.textContent = "Please upload a valid image file.";
    updateAdminPreview(editingExistingImage);
    return;
  }
  if (file.size > maxImageUploadBytes) {
    pendingAdminImageData = "";
    adminImageEl.value = "";
    adminStatusEl.textContent = "Image is too large. Keep image under 8 MB.";
    updateAdminPreview(editingExistingImage);
    return;
  }
  try {
    pendingAdminImageData = await readFileAsDataUrl(file);
    updateAdminPreview(pendingAdminImageData);
    adminStatusEl.textContent = "Image ready. Click Save Prompt.";
  } catch (error) {
    pendingAdminImageData = "";
    adminImageEl.value = "";
    adminStatusEl.textContent = error.message || "Could not read selected image.";
    updateAdminPreview(editingExistingImage);
  }
});

adminForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = adminTitleEl.value.trim();
  const prompt = adminPromptEl.value.trim();
  if (!title || !prompt) {
    adminStatusEl.textContent = "Title and prompt are required.";
    return;
  }

  const id = adminPromptIdEl.value.trim() || slugify(title) || `prompt-${Date.now()}`;
  const existing = promptData.find((entry) => entry.id === id);
  const mainImage = pendingAdminImageData || editingExistingImage || "";
  const nextVersions = Array.isArray(existing?.versions) ? [...existing.versions] : [];
  if (existing) {
    nextVersions.unshift({
      title: existing.title,
      prompt: existing.prompt,
      tagline: existing.tagline,
      tags: existing.tags || [],
      folder: existing.folder || existing.category || "General",
      editedAt: Date.now()
    });
  }
  const item = normalizePrompt({
    id,
    title,
    category: adminCategoryEl.value.trim() || "General",
    folder: adminFolderEl.value.trim() || adminCategoryEl.value.trim() || "General",
    tags: parseTagList(adminTagsEl.value),
    tagline: adminTaglineEl.value.trim(),
    prompt,
    mainImage,
    images: mainImage ? [mainImage] : [],
    featuredInSlider: Boolean(mainImage && adminFeaturedEl.checked),
    versions: nextVersions.slice(0, 5),
    usageCount: Number(existing?.usageCount || 0),
    lastUsedAt: Number(existing?.lastUsedAt || 0),
    testedModel: String(existing?.testedModel || ""),
    updatedAt: Date.now(),
  }, 0);

  const existingIndex = promptData.findIndex((entry) => entry.id === id);
  if (existingIndex >= 0) {
    promptData[existingIndex] = item;
  } else {
    promptData.unshift(item);
  }

  try {
    const saveResult = await savePromptLibrary();
    renderAll();
    resetAdminForm();
    adminStatusEl.textContent = saveResult.bridgeSaved
      ? "Prompt saved."
      : "Prompt saved locally. Open PromptTyper app to sync bridge.";
  } catch (error) {
    adminStatusEl.textContent = error.message;
  }
});

imagePromptGridEl.addEventListener("click", (event) => {
  const copyButton = event.target.closest("button[data-copy-image-prompt]");
  if (copyButton) {
    const text = copyButton.getAttribute("data-copy-image-prompt") || "";
    navigator.clipboard.writeText(text).then(() => {
      const oldText = copyButton.textContent;
      copyButton.textContent = "Copied";
      setTimeout(() => {
        copyButton.textContent = oldText;
      }, 1200);
    });
    return;
  }

  const saveButton = event.target.closest("button[data-save-content]");
  if (saveButton) {
    handlePromptSend(
      saveButton.getAttribute("data-save-title") || "Imported Prompt",
      saveButton.getAttribute("data-save-content") || "",
      "Prompt Bank",
      saveButton
    );
    return;
  }

  const testButton = event.target.closest("button[data-test-content]");
  if (!testButton) return;
  openTestModal({
    id: slugify(testButton.getAttribute("data-test-title") || "test-prompt"),
    title: testButton.getAttribute("data-test-title") || "Prompt",
    category: "Image Prompt",
    prompt: testButton.getAttribute("data-test-content") || "",
    tagline: "",
    images: [],
    mainImage: "",
    featuredInSlider: false,
    folder: "Image Prompt",
    tags: [],
    versions: [],
    usageCount: 0,
    lastUsedAt: 0
  });
});

document.addEventListener("keydown", (event) => {
  const tag = event.target?.tagName?.toLowerCase();
  const isTyping = tag === "input" || tag === "textarea" || event.target?.isContentEditable;
  if (event.key === "Escape") {
    if (!variablesModalEl.classList.contains("hidden")) closeVariablesModal();
    if (!testModalEl.classList.contains("hidden")) {
      pendingPlaygroundPrompt = null;
      testModalEl.classList.add("hidden");
      if (testHintEl) {
        testHintEl.textContent = "Tip: click any AI button to open with current rendered prompt.";
      }
    }
    return;
  }
  if (isTyping) return;
  if (detailViewEl.classList.contains("hidden")) {
    if (event.key === "ArrowDown" && renderedPromptIds.length) {
      event.preventDefault();
      selectedPromptIndex = Math.min(renderedPromptIds.length - 1, selectedPromptIndex + 1);
      renderPromptList();
      document.querySelector(`.prompt-card[data-prompt-index="${selectedPromptIndex}"]`)?.scrollIntoView({ block: "nearest" });
    } else if (event.key === "ArrowUp" && renderedPromptIds.length) {
      event.preventDefault();
      selectedPromptIndex = Math.max(0, selectedPromptIndex - 1);
      renderPromptList();
      document.querySelector(`.prompt-card[data-prompt-index="${selectedPromptIndex}"]`)?.scrollIntoView({ block: "nearest" });
    } else if (event.key === "Enter" && selectedPromptIndex >= 0 && renderedPromptIds[selectedPromptIndex]) {
      event.preventDefault();
      const item = promptData.find((entry) => entry.id === renderedPromptIds[selectedPromptIndex]);
      if (item) handlePromptSend(item.title, item.prompt, "Prompt Bank");
    }
  }
});

window.addEventListener("resize", () => {
  if (!heroSectionEl.classList.contains("hidden")) {
    setupHeroSlider();
  }
});

(async function init() {
  if (!window.PromptBankAuth) {
    window.location.href = "./login/index.html";
    return;
  }
  currentSessionUser = window.PromptBankAuth.requireAuth();
  if (!currentSessionUser) return;
  applySessionUi(currentSessionUser);

  loadPromptMeta();
  loadAiLaunchers();
  await loadPromptLibrary();
  const catalogChanged = ensureExpandedPromptCatalog();
  const heroSeedChanged = ensureHeroSeedPrompts();
  if (catalogChanged || heroSeedChanged) {
    try {
      await savePromptLibrary();
    } catch (_error) {
      // Keep UI usable even if bridge sync fails.
    }
  }
  await checkPromptTyperBridge();
  updateSearchUi();
  renderAll();

  const postLoginToast = window.PromptBankAuth.takePostLoginToast();
  if (postLoginToast) {
    showToast(postLoginToast);
  }

  if (window.location.hash === "#admin") {
    showAdminView();
  }
})();








