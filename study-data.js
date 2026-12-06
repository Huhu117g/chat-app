export const categories = [
  {
    id: "study-techniques",
    name: "Study Techniques",
    icon: "✦",
    description: "Learn actively, connect ideas, and make every session count.",
    tips: [
      {
        id: "active-recall",
        title: "Active Recall",
        explanation: "Testing yourself strengthens memory more reliably than rereading familiar-looking notes.",
        steps: ["Close your notes after a short section.", "Write or say everything you remember.", "Check the source and fill gaps in a different colour."],
        example: "After biology, draw the steps of photosynthesis from memory before checking your diagram.",
        popular: true
      },
      {
        id: "pomodoro",
        title: "Pomodoro Technique",
        explanation: "Short, focused work intervals make it easier to begin and help you notice when attention is fading.",
        steps: ["Choose one small task.", "Work for 25 minutes without switching tasks.", "Take a 5-minute break; after four rounds, take a longer break."],
        example: "Use one round to solve five algebra problems, then stand up and stretch.",
        popular: true,
        addedDays: 2
      },
      {
        id: "feynman-technique",
        title: "Feynman Technique",
        explanation: "Explaining an idea simply exposes the exact places where your understanding is still fuzzy.",
        steps: ["Choose one concept.", "Explain it in plain language as if teaching a beginner.", "Find gaps, review them, and explain again without jargon."],
        example: "Explain supply and demand using a simple example about concert tickets.",
        popular: true
      },
      {
        id: "interleaved-practice",
        title: "Interleaved Practice",
        explanation: "Mixing related problem types helps you learn how to choose a method, not just repeat one.",
        steps: ["Pick three related skills.", "Alternate between them in short sets.", "After each question, name the clue that guided your method."],
        example: "Mix linear equations, graph interpretation, and ratio questions instead of doing 20 of one type.",
        popular: false
      },
      {
        id: "mind-mapping",
        title: "Mind Mapping",
        explanation: "A visual map makes links between a central idea and its supporting concepts easier to see.",
        steps: ["Write the main topic in the centre.", "Add branches for key ideas.", "Label connections with verbs or short phrases."],
        example: "For ecosystems, connect food webs to energy flow, habitats, and population changes.",
        popular: false
      }
    ]
  },
  {
    id: "time-management",
    name: "Time Management",
    icon: "◷",
    description: "Plan realistic study time and protect space for the important work.",
    tips: [
      {
        id: "time-blocking",
        title: "Time Blocking",
        explanation: "Giving a task a specific place in your day turns a vague intention into a plan.",
        steps: ["List the work you need to do.", "Estimate each task, then place it in an open calendar block.", "Leave transition time between blocks and review your plan daily."],
        example: "Block 4:00–4:40 for chemistry questions, followed by a 10-minute break.",
        popular: true
      },
      {
        id: "two-minute-start",
        title: "The Two-Minute Start",
        explanation: "A tiny first action lowers the friction of starting when a task feels too large.",
        steps: ["Define the smallest visible action.", "Commit to doing only that action for two minutes.", "Continue if momentum arrives; otherwise schedule a fresh start."],
        example: "Open the assignment, write its title, and list the first three questions you need to answer.",
        popular: false
      },
      {
        id: "task-batching",
        title: "Batch Similar Tasks",
        explanation: "Grouping similar work reduces the mental cost of repeatedly switching context.",
        steps: ["Collect small tasks of the same kind.", "Set one time block for the batch.", "Keep unrelated tasks off that block's list."],
        example: "Answer course messages together after your study session instead of between problems.",
        popular: false
      },
      {
        id: "eisenhower-matrix",
        title: "Urgent–Important Sort",
        explanation: "Sorting tasks by importance and urgency helps prevent every new request from becoming top priority.",
        steps: ["Write down your open tasks.", "Mark which are important and which have real deadlines.", "Schedule important work before it becomes urgent; defer or drop low-value tasks."],
        example: "Start a project due next week before polishing notes that are already complete.",
        popular: false,
        addedDays: 1
      },
      {
        id: "buffer-planning",
        title: "Plan with Buffer Time",
        explanation: "A plan with breathing room survives delays better than a schedule filled minute by minute.",
        steps: ["Estimate task duration honestly.", "Add a small buffer after demanding blocks.", "Move unfinished work into the buffer or re-plan it deliberately."],
        example: "Allow 50 minutes for a 40-minute assignment so a tricky question does not derail your evening.",
        popular: false
      }
    ]
  },
  {
    id: "memory-improvement",
    name: "Memory Improvement",
    icon: "✧",
    description: "Use evidence-informed ways to remember what you learn for longer.",
    tips: [
      {
        id: "spaced-repetition",
        title: "Spaced Repetition",
        explanation: "Reviewing just before information is likely to fade builds stronger long-term recall.",
        steps: ["Turn key facts into questions or flashcards.", "Review today, then again tomorrow, in a few days, and a week later.", "Spend more time on cards you miss."],
        example: "Review new vocabulary after class, the next day, three days later, then the following week.",
        popular: true,
        addedDays: 3
      },
      {
        id: "chunking",
        title: "Chunk Information",
        explanation: "Grouping details into meaningful units reduces the number of separate pieces you need to hold in mind.",
        steps: ["Find a pattern or common idea among related facts.", "Give the group a short label.", "Practise recalling both the label and its members."],
        example: "Remember the stages of a process as three named phases rather than a long unstructured list.",
        popular: false
      },
      {
        id: "mnemonic-links",
        title: "Create a Mnemonic",
        explanation: "A memorable cue can help you retrieve an ordered list or a tricky set of terms.",
        steps: ["Choose the facts that need an extra cue.", "Build an acronym, phrase, or vivid image from them.", "Test whether the cue retrieves the correct facts, not just the phrase."],
        example: "Use a short phrase whose first letters match the order of the planets you need to recall.",
        popular: false
      },
      {
        id: "dual-coding",
        title: "Pair Words with Visuals",
        explanation: "Connecting a concise explanation with a useful diagram creates more than one route back to an idea.",
        steps: ["Write the idea in a sentence.", "Draw a diagram that shows its structure or process.", "Explain how each part of the drawing matches the sentence."],
        example: "Pair a short note about cell division with a labelled sequence diagram.",
        popular: false
      },
      {
        id: "sleep-memory",
        title: "Protect Your Sleep",
        explanation: "Regular, adequate sleep supports attention and memory consolidation; late-night cramming often costs focus the next day.",
        steps: ["Set a realistic wind-down time before an exam.", "Review key ideas earlier, then stop studying before bed.", "Keep a consistent sleep schedule when possible."],
        example: "Do a short flashcard review after dinner, then get a full night's sleep instead of studying until dawn.",
        popular: true
      }
    ]
  },
  {
    id: "exam-preparation",
    name: "Exam Preparation",
    icon: "▣",
    description: "Turn exam preparation into a clear cycle of practice and feedback.",
    tips: [
      {
        id: "past-papers",
        title: "Practise Past Papers",
        explanation: "Previous questions reveal the format, wording, and depth of knowledge an exam expects.",
        steps: ["Find official or teacher-approved past questions.", "Attempt a section before looking at solutions.", "Mark it against the rubric and list the errors to revisit."],
        example: "Complete one timed essay question, then compare your argument and evidence with the marking guide.",
        popular: true
      },
      {
        id: "error-log",
        title: "Keep an Error Log",
        explanation: "Recording why an answer went wrong turns mistakes into a targeted revision plan.",
        steps: ["Write the question or skill you missed.", "Name the cause: knowledge gap, misread, or process error.", "Add a corrected method and retry a similar question later."],
        example: "Log that you forgot to convert units, then add a unit check to your next physics solution.",
        popular: false
      },
      {
        id: "exam-blueprint",
        title: "Build an Exam Blueprint",
        explanation: "Mapping the syllabus against exam topics prevents revision from drifting toward only familiar chapters.",
        steps: ["List every examinable topic.", "Rate confidence and importance for each.", "Schedule low-confidence, high-importance topics first."],
        example: "Mark organic chemistry as high-weight and low-confidence, then give it two focused blocks this week.",
        popular: false
      },
      {
        id: "timed-mock",
        title: "Use Timed Mocks",
        explanation: "A realistic practice run builds pacing and helps you spot where exam conditions change your performance.",
        steps: ["Choose a representative paper or question set.", "Use the real time limit and permitted materials.", "Review accuracy and pacing separately afterward."],
        example: "If a 60-minute paper has three sections, record the time spent on each before reviewing answers.",
        popular: false,
        addedDays: 4
      },
      {
        id: "question-deconstruction",
        title: "Unpack the Question",
        explanation: "Identifying command words and constraints helps you answer what was asked rather than everything you know.",
        steps: ["Underline the command word, such as compare or justify.", "Circle the topic and any limits in the question.", "Plan an answer that directly satisfies each part."],
        example: "For 'compare two methods and justify one,' include both similarities/differences and a reasoned choice.",
        popular: false
      }
    ]
  },
  {
    id: "focus-concentration",
    name: "Focus & Concentration",
    icon: "◎",
    description: "Make it easier to settle into one task and stay with it.",
    tips: [
      {
        id: "single-tasking",
        title: "Single-Task on Purpose",
        explanation: "Switching between tasks repeatedly costs attention; one clear target makes deep work more likely.",
        steps: ["Write one outcome for this session.", "Close tabs and materials unrelated to it.", "Keep a note for distracting thoughts and return to the task."],
        example: "For the next 25 minutes, solve the assigned statistics problems only.",
        popular: true
      },
      {
        id: "distraction-list",
        title: "Use a Distraction List",
        explanation: "Parking unrelated reminders lets you acknowledge them without immediately acting on them.",
        steps: ["Keep paper beside your workspace.", "Write down interruptions as they occur.", "Review the list during your next planned break."],
        example: "Write 'reply to Sam' on the list, then finish the paragraph before checking messages.",
        popular: false
      },
      {
        id: "focus-sprint",
        title: "Start with a Focus Sprint",
        explanation: "A short, defined sprint helps you build concentration gradually rather than waiting to feel motivated.",
        steps: ["Choose a 15–25 minute interval.", "Set one specific task and a timer.", "Take a genuine short break before deciding on another sprint."],
        example: "Spend one 20-minute sprint outlining a lab report, then pause for water.",
        popular: false
      },
      {
        id: "workspace-reset",
        title: "Reset Your Workspace",
        explanation: "A tidy, prepared workspace reduces small decisions and makes study materials easier to reach.",
        steps: ["Clear unrelated items from your desk.", "Put only the materials for the next task within reach.", "Set up water, lighting, and a comfortable position."],
        example: "Before revising history, leave out the textbook, your timeline, and one blank sheet for recall.",
        popular: false
      },
      {
        id: "digital-boundaries",
        title: "Set Digital Boundaries",
        explanation: "Reducing avoidable alerts protects attention during the time you have chosen to study.",
        steps: ["Silence non-essential notifications for one work block.", "Keep your phone out of arm's reach if practical.", "Check messages at a planned break rather than continuously."],
        example: "Enable focus mode for a 30-minute study block and let important contacts bypass it if needed.",
        popular: false
      }
    ]
  },
  {
    id: "productivity-hacks",
    name: "Productivity Hacks",
    icon: "↗",
    description: "Small systems that turn good intentions into steady progress.",
    tips: [
      {
        id: "weekly-review",
        title: "Do a Weekly Review",
        explanation: "A brief weekly reset helps you catch deadlines and choose priorities before the week gets busy.",
        steps: ["Check each course calendar and upcoming deadline.", "Review unfinished tasks and decide their next action.", "Choose a few priorities for the coming week."],
        example: "On Sunday, notice a lab due Thursday and reserve two work blocks before then.",
        popular: false
      },
      {
        id: "three-priorities",
        title: "Choose Three Priorities",
        explanation: "A short priority list keeps the day focused when many tasks compete for attention.",
        steps: ["Write all tasks down first.", "Choose up to three meaningful outcomes for today.", "Put remaining tasks on another day or in a small-task block."],
        example: "Today's three: finish the problem set, review lecture 4, and email the project group.",
        popular: true
      },
      {
        id: "next-action",
        title: "Define the Next Action",
        explanation: "Concrete actions are easier to begin than broad labels like 'study biology'.",
        steps: ["Choose a project or topic.", "Write the next physical action as a verb and object.", "Keep working through one next action at a time."],
        example: "Replace 'revise biology' with 'draw the immune response from memory'.",
        popular: false
      },
      {
        id: "reduce-friction",
        title: "Make Starting Easier",
        explanation: "Preparing the first step in advance removes avoidable setup when it is time to work.",
        steps: ["At the end of a session, write where to resume.", "Leave the needed document or book ready.", "Begin the next session with that prepared step."],
        example: "Leave a note: 'Next: solve questions 6–10 using the substitution method.'",
        popular: false
      },
      {
        id: "match-energy",
        title: "Match Tasks to Energy",
        explanation: "Planning demanding work for your more alert hours can make the same time more effective.",
        steps: ["Notice when you tend to feel most alert.", "Reserve those periods for challenging tasks where possible.", "Use lower-energy periods for review, organising, or breaks."],
        example: "Work through new calculus problems in the morning and organise flashcards later in the day.",
        popular: false
      }
    ]
  },
  {
    id: "note-taking",
    name: "Note-Taking Methods",
    icon: "▤",
    description: "Capture ideas in a form that makes understanding and review easier.",
    tips: [
      {
        id: "cornell-notes",
        title: "Try Cornell Notes",
        explanation: "A cue column and short summary make lecture notes useful for later self-testing.",
        steps: ["Divide the page into notes, cue, and summary areas.", "Capture key ideas in the main area during class.", "Add questions in the cue column and a short summary after class."],
        example: "Cover the notes column and use your cue questions to recall the lecture's main arguments.",
        popular: true
      },
      {
        id: "outline-notes",
        title: "Use a Clear Outline",
        explanation: "A nested outline shows how main ideas support details and examples.",
        steps: ["Write the main topic as a heading.", "Indent supporting ideas beneath it.", "Add evidence or examples under the idea they explain."],
        example: "For a history lecture, place causes under the event and evidence under each cause.",
        popular: false
      },
      {
        id: "concept-map-notes",
        title: "Map Concept Connections",
        explanation: "A concept map records relationships, not just a list of terms.",
        steps: ["Write important concepts in separate bubbles.", "Connect related bubbles with labelled arrows.", "Check that each label explains the relationship."],
        example: "Connect 'inflation' to 'purchasing power' with the phrase 'reduces'.",
        popular: false
      },
      {
        id: "paraphrase-notes",
        title: "Paraphrase as You Note",
        explanation: "Restating an idea in your own words is a quick check that you are processing rather than copying.",
        steps: ["Listen or read for one complete idea.", "Look away from the source briefly.", "Write a concise restatement and preserve essential terms."],
        example: "Instead of copying a definition, explain the concept in one sentence and add the formal term beside it.",
        popular: false,
        addedDays: 1
      },
      {
        id: "same-day-review",
        title: "Review Notes the Same Day",
        explanation: "A short review soon after class helps clarify shorthand and identify questions while context is fresh.",
        steps: ["Spend 10 minutes reviewing the day's notes.", "Fill in missing labels or definitions from reliable course material.", "Write two questions to test yourself later."],
        example: "After a lecture, label the diagram and turn its three stages into recall questions.",
        popular: false
      }
    ]
  },
  {
    id: "stress-management",
    name: "Stress Management",
    icon: "☼",
    description: "Build calmer study routines with breaks, planning, and perspective.",
    tips: [
      {
        id: "slow-breathing",
        title: "Take a Slow Breathing Break",
        explanation: "A brief, comfortable breathing pause can help you reset when you notice tension rising.",
        steps: ["Pause and sit comfortably.", "Breathe gently and make each exhale a little slower, without forcing it.", "Return to one small task when you feel ready."],
        example: "Take a minute of easy, slow breaths before reopening a difficult assignment.",
        popular: false
      },
      {
        id: "grounding-break",
        title: "Ground Yourself in the Present",
        explanation: "Noticing your immediate surroundings can interrupt a spiral of worries long enough to choose a next step.",
        steps: ["Pause and look around the room.", "Name a few things you can see, hear, and feel.", "Write the next manageable action for your study task."],
        example: "After noticing five things around you, decide to read just one page and note its main claim.",
        popular: false
      },
      {
        id: "worry-window",
        title: "Schedule a Worry Window",
        explanation: "Writing worries down and setting a time to address them can stop them from repeatedly interrupting a work block.",
        steps: ["Write the worry in a note.", "If it needs action, add a specific follow-up time.", "Return to your current task and revisit the note at that time."],
        example: "Write 'ask about exam format' and add it to tomorrow's office-hours reminder.",
        popular: false
      },
      {
        id: "realistic-study-plan",
        title: "Make a Realistic Plan",
        explanation: "A plan based on available time is more useful than an ideal schedule that leaves no room to rest.",
        steps: ["List the deadlines and fixed commitments first.", "Choose a small number of focused study blocks.", "Include meals, sleep, and breaks as part of the plan."],
        example: "Plan two 40-minute revision blocks after class rather than expecting to study all evening.",
        popular: true
      },
      {
        id: "restorative-break",
        title: "Take a Real Break",
        explanation: "A restorative break gives your attention a chance to recover better than switching to another demanding screen task.",
        steps: ["Choose a break length before you start.", "Stand, stretch, get water, or step outside if possible.", "Return at the planned time or consciously reschedule."],
        example: "After a focus block, take five minutes away from the desk instead of opening a new feed.",
        popular: false
      }
    ]
  },
  {
    id: "competitive-exams",
    name: "Competitive Exam Preparation",
    icon: "⌁",
    description: "Prepare strategically for high-stakes entrance and competitive exams.",
    tips: [
      {
        id: "syllabus-map",
        title: "Map the Full Syllabus",
        explanation: "A complete syllabus map gives your preparation structure and reveals neglected areas early.",
        steps: ["Use the official syllabus as your checklist.", "Break broad topics into testable subtopics.", "Mark each one as not started, practising, or ready to review."],
        example: "Split a physics unit into laws, derivations, common question types, and formulas.",
        popular: true
      },
      {
        id: "topic-weightage",
        title: "Prioritise with Evidence",
        explanation: "Past papers can suggest recurring formats, but a balanced plan still covers the full syllabus.",
        steps: ["Review several official papers or exam guides.", "Note recurring topics and question styles.", "Prioritise weak, important topics without treating predictions as guarantees."],
        example: "If data interpretation appears often and is a weak area, schedule extra practice while maintaining other topics.",
        popular: false
      },
      {
        id: "mock-analysis",
        title: "Analyse Every Mock",
        explanation: "A mock score is most useful when you identify the causes behind missed or slow questions.",
        steps: ["Mark each error by topic and cause.", "Separate knowledge gaps from timing or reading mistakes.", "Choose one specific adjustment for the next mock."],
        example: "If you lose time on lengthy passages, practise a set with a planned time limit and review your pacing.",
        popular: true
      },
      {
        id: "current-affairs-system",
        title: "Use a Current-Affairs System",
        explanation: "Short, regular review and retrieval are more manageable than trying to memorise a large backlog at once.",
        steps: ["Choose a reliable source and a fixed short reading slot.", "Summarise key items in your own words.", "Review summaries weekly with questions or flashcards."],
        example: "At week's end, answer five questions from your notes before adding new items.",
        popular: false,
        addedDays: 2
      },
      {
        id: "exam-simulation",
        title: "Practise Exam Conditions",
        explanation: "Practising the real format helps you rehearse instructions, pacing, and transitions between sections.",
        steps: ["Use an official-format paper and permitted materials.", "Follow the actual time limit and section order.", "Afterward, review both answers and your pacing decisions."],
        example: "Practise bubbling an answer sheet while keeping a time checkpoint for each section.",
        popular: false
      }
    ]
  },
  {
    id: "smart-revision",
    name: "Smart Revision Techniques",
    icon: "⟳",
    description: "Revisit important ideas in varied ways and turn revision into practice.",
    tips: [
      {
        id: "revision-ladder",
        title: "Build a Revision Ladder",
        explanation: "A simple sequence of review dates helps you revisit material before it disappears from memory.",
        steps: ["After learning a topic, schedule a short first review.", "Add later checks a few days and a week apart.", "Use each review to retrieve first, then correct gaps."],
        example: "Review today's lecture tomorrow, again on Friday, and once more next week.",
        popular: false
      },
      {
        id: "blurting",
        title: "Use the Blurting Method",
        explanation: "Writing everything you can remember on a blank page reveals gaps more honestly than highlighting.",
        steps: ["Choose a small topic and set a short timer.", "Write key facts, steps, or arguments from memory.", "Compare with reliable notes and turn omissions into questions."],
        example: "Blurt the causes of a historical event, then check which causes or links you left out.",
        popular: true,
        addedDays: 1
      },
      {
        id: "cumulative-review",
        title: "Review Cumulatively",
        explanation: "Mixing older material into new revision prevents earlier topics from quietly dropping out of practice.",
        steps: ["Reserve part of each revision session for older topics.", "Rotate topics across the week.", "Track which older ideas still need retrieval practice."],
        example: "Use the first 10 minutes of today's session to answer questions from last month's unit.",
        popular: false
      },
      {
        id: "mixed-practice",
        title: "Mix Question Types",
        explanation: "Mixed practice prepares you to recognise which approach fits a problem when the method is not announced.",
        steps: ["Gather questions from several recently studied topics.", "Shuffle them into a short set.", "Explain why you chose each method after answering."],
        example: "Mix area, probability, and ratio questions, then identify the clue that selected each formula.",
        popular: false
      },
      {
        id: "teach-back",
        title: "Teach It Back",
        explanation: "A short teach-back checks whether you can organise and explain a topic without relying on notes.",
        steps: ["Choose one idea and set a two-minute limit.", "Explain it aloud in a logical order.", "Note where you hesitate, then revisit that part."],
        example: "Give an imaginary classmate a two-minute explanation of how a bill becomes law.",
        popular: false
      }
    ]
  }
];

export const quotes = [
  { text: "Progress is built one focused minute at a time.", author: "A note for today" },
  { text: "Curiosity turns a difficult topic into a question worth answering.", author: "A note for today" },
  { text: "Your next small step is more useful than a perfect plan.", author: "A note for today" },
  { text: "Practice today is a gift to your future self.", author: "A note for today" },
  { text: "Rest is part of the rhythm that makes focus possible.", author: "A note for today" },
  { text: "Every mistake gives you a clue for your next attempt.", author: "A note for today" }
];
