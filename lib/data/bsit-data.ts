import { SpecializationTrack, BSITSubject, LearningResource, RoadmapLevel } from "@/types";

export const FEATURED_TRACKS: SpecializationTrack[] = [
  {
    id: "track-1",
    slug: "fullstack-modern-web",
    title: "Full-Stack Web Engineering",
    tagline: "Master Next.js, React, Node.js, REST & GraphQL APIs, and Modern Databases.",
    description: "Build scalable, real-world web applications from frontend user interfaces to serverless backends and relational/NoSQL databases.",
    iconName: "Code2",
    category: "Full-Stack",
    difficulty: "Intermediate",
    estimatedHours: 120,
    featured: true,
    skills: ["Next.js 15", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma ORM", "Docker"],
    moduleCount: 16,
    color: "from-indigo-500 to-violet-600",
  },
  {
    id: "track-2",
    slug: "cloud-devops-systems",
    title: "Cloud Computing & DevOps",
    tagline: "Deploy, orchestrate, and scale enterprise workloads on AWS and Kubernetes.",
    description: "Learn infrastructure as code, CI/CD pipelines, containerization with Docker & Kubernetes, and multi-cloud serverless deployment.",
    iconName: "Cloud",
    category: "Cloud & DevOps",
    difficulty: "Advanced",
    estimatedHours: 140,
    featured: true,
    skills: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Linux Admin"],
    moduleCount: 18,
    color: "from-blue-500 to-cyan-600",
  },
  {
    id: "track-3",
    slug: "cybersecurity-secops",
    title: "Cybersecurity & Offensive SecOps",
    tagline: "Protect enterprise networks, audit vulnerabilities, and master ethical hacking.",
    description: "Hands-on penetration testing, network defense, cryptography principles, SIEM monitoring, and web application security auditing.",
    iconName: "ShieldCheck",
    category: "Cybersecurity",
    difficulty: "Advanced",
    estimatedHours: 150,
    featured: true,
    skills: ["Wireshark", "Metasploit", "Nmap", "Burp Suite", "Network Security", "Cryptography"],
    moduleCount: 20,
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: "track-4",
    slug: "data-ai-engineering",
    title: "Data Engineering & Applied AI",
    tagline: "Process big data, build ML pipelines, and integrate generative AI agents.",
    description: "Transform raw datasets into actionable insights using Python, PySpark, vector databases, and modern AI LLM integrations.",
    iconName: "BrainCircuit",
    category: "Data & AI",
    difficulty: "Intermediate",
    estimatedHours: 130,
    featured: true,
    skills: ["Python", "PyTorch", "SQL/BigQuery", "LangChain", "Vector DBs", "Scikit-Learn"],
    moduleCount: 14,
    color: "from-amber-500 to-orange-600",
  },
];

export const BSIT_SUBJECTS: BSITSubject[] = [
  // Year 1
  {
    id: "cc101",
    code: "CC101",
    title: "Introduction to Computing",
    description: "Foundational concepts of hardware, operating systems, computing ethics, and binary logic systems.",
    yearLevel: 1,
    semester: 1,
    units: 3,
    prerequisites: [],
    tags: ["Fundamentals", "Hardware", "OS", "Binary Logic"],
    careerRelevance: "Essential foundation for Computer Architecture, Operating Systems, and Assembly/Systems Engineering.",
    modules: [
      {
        id: "m1",
        title: "Computer Architecture & Hardware Subsystems",
        duration: "2 hrs",
        topicsCount: 5,
        completed: true,
        description: "Von Neumann architecture, Central Processing Unit (CPU) internals, Arithmetic Logic Unit (ALU), Control Unit, Registers, System Bus, and RAM/Cache hierarchy.",
        lessons: [
          {
            id: "l1-1",
            title: "The Von Neumann Architecture Model",
            duration: "30 mins",
            summary: "Learn how modern computers fetch, decode, execute, and store instructions using unified memory architecture.",
            contentMarkdown: `### The Von Neumann Model

Modern computer hardware operates on the **Von Neumann Architecture**, designed around four primary components:
1. **CPU (Central Processing Unit)**: Contains the Control Unit (CU), Arithmetic Logic Unit (ALU), and high-speed registers (Accumulator, Program Counter).
2. **Main Memory (RAM)**: Stores both executable code instructions and active runtime data.
3. **Input/Output (I/O) Interfaces**: Peripherals connecting the machine to human operators and networks.
4. **System Bus**: High-speed communication channels divided into Data Bus, Address Bus, and Control Bus.

#### Machine Fetch-Decode-Execute Cycle
\`\`\`
[1. Fetch Instruction] ──> [2. Decode Instruction] ──> [3. Execute ALU Operation] ──> [4. Store Result]
\`\`\`
`,
            codeSnippet: `// C Pseudo-code representing CPU Fetch-Execute Cycle
while (power_on) {
    uint32_t instruction = memory[program_counter++];
    uint8_t opcode = (instruction >> 24) & 0xFF;
    execute_opcode(opcode, instruction);
}`,
          },
          {
            id: "l1-2",
            title: "Memory Hierarchy: Cache, SRAM, DRAM & Storage",
            duration: "45 mins",
            summary: "Understand the trade-offs between speed, volatile capacity, latency, and cost across L1/L2/L3 cache and main memory.",
            contentMarkdown: `### Memory Latency Pyramid

Computer memory is organized hierarchically to maximize speed while keeping costs manageable:
- **Registers**: < 1 ns latency, 64-bit capacity per register.
- **L1 / L2 Cache**: 1 - 4 ns latency, SRAM (Static RAM).
- **L3 Shared Cache**: 10 - 20 ns latency.
- **Main Memory (DRAM)**: 50 - 100 ns latency, volatile dynamic RAM.
- **NVMe SSD / Storage**: 10,000+ ns latency, non-volatile persistence.`,
          },
        ],
        quiz: [
          {
            id: "q1-1",
            question: "Which CPU component performs arithmetic operations like addition, subtraction, and bitwise AND/OR logic?",
            options: ["Control Unit (CU)", "Arithmetic Logic Unit (ALU)", "Program Counter (PC)", "Instruction Register (IR)"],
            correctIndex: 1,
            explanation: "The Arithmetic Logic Unit (ALU) is specifically built with logic gates to perform all arithmetic and logical operations in the CPU.",
          },
          {
            id: "q1-2",
            question: "Which type of memory has the lowest access latency in modern CPU architectures?",
            options: ["DRAM", "L3 Cache", "CPU Registers", "NVMe SSD"],
            correctIndex: 2,
            explanation: "CPU Registers reside directly inside the core silicon execution pipeline and have sub-nanosecond access latency.",
          },
        ],
      },
      {
        id: "m2",
        title: "Number Systems, Binary Arithmetic & Boolean Logic",
        duration: "3 hrs",
        topicsCount: 6,
        completed: true,
        description: "Binary, Octal, Hexadecimal number conversions, Two's Complement representation, and Boolean AND/OR/XOR logic gates.",
        lessons: [
          {
            id: "l2-1",
            title: "Hexadecimal & Binary Number Conversions",
            duration: "45 mins",
            summary: "Master converting base-10 decimal values to base-2 binary and base-16 hexadecimal notation used in memory addresses.",
            contentMarkdown: `### Base-2 (Binary) vs Base-16 (Hexadecimal)

Computers express voltage states as **0 (Low)** and **1 (High)**. Hexadecimal ($0-9, A-F$) is used as shorthand where 1 hex digit represents 4 binary bits (1 nibble).

| Decimal | Binary | Hexadecimal |
|:-------:|:------:|:-----------:|
| 10      | 1010   | 0xA         |
| 15      | 1111   | 0xF         |
| 255     | 1111 1111 | 0xFF     |
`,
            codeSnippet: `# Python binary and hex representation
val = 255
print(bin(val))  # Output: 0b11111111
print(hex(val))  # Output: 0xff`,
          },
          {
            id: "l2-2",
            title: "Boolean Logic Gates (AND, OR, NOT, XOR, NAND)",
            duration: "45 mins",
            summary: "Truth tables and logic gate operations fundamental to hardware circuits.",
            contentMarkdown: `### Truth Table Reference
- **AND ($A \\cdot B$)**: Output is 1 only if both inputs are 1.
- **OR ($A + B$)**: Output is 1 if at least one input is 1.
- **XOR ($A \\oplus B$)**: Output is 1 if inputs are different.`,
          },
        ],
        quiz: [
          {
            id: "q2-1",
            question: "What is the decimal equivalent of binary number 1011?",
            options: ["9", "11", "13", "15"],
            correctIndex: 1,
            explanation: "1*8 + 0*4 + 1*2 + 1*1 = 8 + 0 + 2 + 1 = 11.",
          },
        ],
      },
      {
        id: "m3",
        title: "Operating System Fundamentals & Kernel Architecture",
        duration: "2.5 hrs",
        topicsCount: 4,
        completed: false,
        description: "Process management, virtual memory paging, file systems (NTFS/ext4), shell commands, and system calls.",
        lessons: [
          {
            id: "l3-1",
            title: "Kernel Modes & Process Scheduling",
            duration: "40 mins",
            summary: "Distinguish between User Mode and Kernel Mode privileges, context switching, and round-robin CPU scheduling.",
            contentMarkdown: `### Kernel Privilege Rings

Modern CPUs enforce hardware isolation via Privilege Rings:
- **Ring 0 (Kernel Mode)**: Full unrestricted access to CPU hardware and physical memory.
- **Ring 3 (User Mode)**: Restricted execution environment where student applications run safely.`,
          },
        ],
        quiz: [
          {
            id: "q3-1",
            question: "What privilege ring does user applications run in to prevent direct memory corruptions?",
            options: ["Ring 0 (Kernel Mode)", "Ring 1", "Ring 2", "Ring 3 (User Mode)"],
            correctIndex: 3,
            explanation: "User Mode (Ring 3) prevents user applications from overwriting OS kernel memory directly.",
          },
        ],
      },
    ],
  },
  {
    id: "cc102",
    code: "CC102",
    title: "Fundamentals of Programming",
    description: "Core algorithms, control structures, data types, and problem-solving techniques using C++ and Python.",
    yearLevel: 1,
    semester: 1,
    units: 3,
    prerequisites: [],
    tags: ["Programming", "Algorithms", "C++", "Python"],
    careerRelevance: "Essential prerequisite for Software Development, Algorithms, and Code Engineering.",
    modules: [
      {
        id: "m4",
        title: "Variables, Data Types & Control Flow",
        duration: "4 hrs",
        topicsCount: 8,
        completed: true,
        description: "Primitive types, conditional if-else statements, switch-case logic, while loops, and for loops.",
        lessons: [
          {
            id: "l4-1",
            title: "Control Flow: Conditionals & Iteration",
            duration: "50 mins",
            summary: "Master decision making branches and repetitive loop execution structures in C++ and Python.",
            contentMarkdown: `### Control Flow Constructs

\`\`\`cpp
#include <iostream>

int main() {
    int score = 85;
    if (score >= 90) {
        std::cout << "Grade: A" << std::endl;
    } else if (score >= 80) {
        std::cout << "Grade: B" << std::endl;
    } else {
        std::cout << "Grade: C" << std::endl;
    }
    return 0;
}
\`\`\`
`,
          },
        ],
        quiz: [
          {
            id: "q4-1",
            question: "Which loop structure is guaranteed to execute its code block at least once?",
            options: ["for loop", "while loop", "do-while loop", "nested loop"],
            correctIndex: 2,
            explanation: "A do-while loop evaluates its termination condition at the end of the loop body, guaranteeing at least 1 execution.",
          },
        ],
      },
      {
        id: "m5",
        title: "Functions, Scope & Recursion",
        duration: "3 hrs",
        topicsCount: 5,
        completed: false,
        description: "Modular code organization using function parameters, return values, global vs local variable scope, and recursive call stacks.",
      },
    ],
  },
  {
    id: "cc201",
    code: "CC201",
    title: "Data Structures & Algorithms",
    description: "Linear and non-linear data structures, Big-O algorithm analysis, sorting, searching, and graph traversals.",
    yearLevel: 2,
    semester: 1,
    units: 3,
    prerequisites: ["CC102", "CC103"],
    tags: ["DSA", "Trees", "Graphs", "Complexity Analysis"],
    careerRelevance: "Critical requirement for technical software interviews and high-performance engineering.",
    modules: [
      {
        id: "m10",
        title: "Big-O Asymptotic Analysis & Space Complexity",
        duration: "2.5 hrs",
        topicsCount: 4,
        completed: false,
        description: "Evaluate algorithmic efficiency using Big-O, Big-Omega, and Big-Theta notation.",
        lessons: [
          {
            id: "l10-1",
            title: "Understanding Big-O Time Complexity",
            duration: "40 mins",
            summary: "Compare $O(1)$, $O(\\log N)$, $O(N)$, $O(N \\log N)$, and $O(N^2)$ algorithmic growth rates.",
            contentMarkdown: `### Big-O Complexity Hierarchy

1. **$O(1)$ Constant**: Direct array index lookup.
2. **$O(\\log N)$ Logarithmic**: Binary Search in sorted array.
3. **$O(N)$ Linear**: Single loop iteration through list.
4. **$O(N \\log N)$ Linearithmic**: Merge Sort, QuickSort average case.
5. **$O(N^2)$ Quadratic**: Nested loops (Bubble Sort).
`,
          },
        ],
      },
      {
        id: "m11",
        title: "Linear Structures: Stacks, Queues & Linked Lists",
        duration: "4 hrs",
        topicsCount: 7,
        completed: false,
        description: "LIFO stack operations, FIFO queue queues, singly & doubly linked list pointer manipulations.",
      },
    ],
  },
  {
    id: "ipt101",
    code: "IPT101",
    title: "Information Management & Database Systems",
    description: "Relational database design, ER modeling, SQL querying, normalization (1NF-3NF), and indexing optimization.",
    yearLevel: 2,
    semester: 1,
    units: 3,
    prerequisites: ["CC102"],
    tags: ["SQL", "Relational DB", "PostgreSQL", "Normalization"],
    careerRelevance: "Core foundation for Data Engineering, Backend Web API design, and Database Administration.",
    modules: [
      {
        id: "m14",
        title: "Entity-Relationship (ER) Modeling & Schema Design",
        duration: "3 hrs",
        topicsCount: 5,
        completed: false,
        description: "Entity sets, attributes, primary keys, foreign key constraints, and 1:1, 1:N, M:N relationships.",
      },
      {
        id: "m15",
        title: "Advanced SQL: INNER JOIN, GROUP BY & Subqueries",
        duration: "5 hrs",
        topicsCount: 10,
        completed: false,
        description: "Writing high-performance relational queries with PostgreSQL.",
      },
    ],
  },
  {
    id: "sia101",
    code: "SIA101",
    title: "Systems Integration & Architecture",
    description: "Enterprise software integration, microservices architecture, RESTful API design, and message broker systems.",
    yearLevel: 3,
    semester: 1,
    units: 3,
    prerequisites: ["IPT101", "CC201"],
    tags: ["Microservices", "REST APIs", "System Architecture", "Docker"],
    careerRelevance: "Essential skills for Systems Architects, Middleware Integrators, and Cloud Engineers.",
    modules: [
      {
        id: "m20",
        title: "RESTful API Standards & OpenAPI Specifications",
        duration: "4 hrs",
        topicsCount: 6,
        completed: false,
        description: "HTTP verbs (GET, POST, PUT, DELETE), status codes, JSON payload design, and OAuth2 security.",
      },
    ],
  },
  {
    id: "web102",
    code: "WEB102",
    title: "Advanced Web Development",
    description: "Single Page Application frameworks (React/Next.js), server side rendering, state management, and modern CSS.",
    yearLevel: 3,
    semester: 1,
    units: 3,
    prerequisites: ["CC102", "IPT101"],
    tags: ["React", "Next.js", "TypeScript", "Tailwind"],
    careerRelevance: "Direct track into Full-Stack Web Engineering and Senior Frontend Development roles.",
    modules: [
      {
        id: "m24",
        title: "Next.js App Router & Server Components",
        duration: "5 hrs",
        topicsCount: 9,
        completed: false,
        description: "React Server Components (RSC), Client Components ('use client'), layout inheritance, and Server Actions.",
      },
    ],
  },
  {
    id: "cap101",
    code: "CAP101",
    title: "BSIT Capstone Project I & II",
    description: "Industry-aligned software production, system development lifecycle, agile testing, documentation, and defense.",
    yearLevel: 4,
    semester: 1,
    units: 3,
    prerequisites: ["SIA101", "WEB102"],
    tags: ["Capstone", "Agile", "System Defense", "Production Deployment"],
    careerRelevance: "The ultimate culmination of your BSIT degree demonstrating full-stack engineering proficiency to hiring managers.",
    modules: [
      {
        id: "m26",
        title: "Project Requirements Engineering & Agile Planning",
        duration: "5 hrs",
        topicsCount: 6,
        completed: false,
        description: "Drafting software requirement specifications (SRS), user stories, Gantt charts, and sprint backlogs.",
      },
    ],
  },
];

export const LEARNING_RESOURCES: LearningResource[] = [
  {
    id: "res-1",
    title: "Modern Next.js 15 App Router Blueprint",
    description: "Official guide covering Server Components, React Suspense, Server Actions, and Route Handlers.",
    type: "Documentation",
    url: "https://nextjs.org/docs",
    category: "Full-Stack",
    isPopular: true,
    author: "Vercel Engineering",
  },
  {
    id: "res-2",
    title: "Interactive SQL & Database Normalization Masterclass",
    description: "Hands-on browser playground to practice SQL Joins, Indexing, and ERD normalization exercises.",
    type: "Interactive Lab",
    url: "#",
    category: "Databases",
    isPopular: true,
    author: "BSIT Advance Faculty",
  },
  {
    id: "res-3",
    title: "AWS Certified Cloud Practitioner & Solutions Architect",
    description: "Comprehensive study notes, architecture diagrams, and mock quiz sets tailored for BSIT students.",
    type: "Cheat Sheet",
    url: "#",
    category: "Cloud",
    isPopular: false,
    author: "Cloud Student Group",
  },
  {
    id: "res-4",
    title: "Cybersecurity Hands-on Pentesting Laboratory",
    description: "Guided CTF challenges covering web application security, SQL injection, and XSS prevention.",
    type: "Interactive Lab",
    url: "#",
    category: "Cybersecurity",
    isPopular: true,
    author: "SecOps Guild",
  },
];

export const ROADMAP_LEVELS: RoadmapLevel[] = [
  {
    level: 1,
    title: "Phase 1: Core Fundamentals & Algorithmic Logic",
    description: "Build an rock-solid grounding in programming logic, hardware structures, and version control.",
    nodes: [
      {
        id: "node-1",
        title: "Programming Basics (C++ / Python)",
        description: "Variables, conditional logic, loops, function definitions, and memory basics.",
        status: "completed",
        subtopics: ["Control Flow", "Functions", "Arrays & Vectors"],
        subjectCode: "CC102",
      },
      {
        id: "node-2",
        title: "Hardware Architecture & Logic",
        description: "Von Neumann architecture, binary logic gates, and CPU instruction cycles.",
        status: "completed",
        subtopics: ["Binary Logic", "CPU Registers", "ALU"],
        subjectCode: "CC101",
      },
    ],
  },
  {
    level: 2,
    title: "Phase 2: Data Structures, Databases & Web Core",
    description: "Master computational structures, relational databases, and dynamic web interfaces.",
    nodes: [
      {
        id: "node-3",
        title: "Data Structures & Big-O",
        description: "Stacks, queues, linked lists, trees, and algorithmic complexity analysis.",
        status: "in-progress",
        subtopics: ["Time Complexity", "Trees & BST", "Sorting"],
        subjectCode: "CC201",
      },
      {
        id: "node-4",
        title: "Relational Databases & SQL",
        description: "Database normalization, complex SQL joins, indexing, and transactional ACID properties.",
        status: "in-progress",
        subtopics: ["ERD Design", "Subqueries", "Indexing"],
        subjectCode: "IPT101",
      },
    ],
  },
  {
    level: 3,
    title: "Phase 3: Systems Architecture & Specialization Track",
    description: "Select your career track (Full-Stack, Cloud, SecOps, or AI) and build production projects.",
    nodes: [
      {
        id: "node-5",
        title: "Full-Stack Web / Cloud Infrastructure",
        description: "Next.js, TypeScript, RESTful APIs, Docker containerization, and cloud deployment.",
        status: "locked",
        subtopics: ["Next.js App Router", "Prisma ORM", "Docker Containers"],
        subjectCode: "WEB102",
      },
      {
        id: "node-6",
        title: "BSIT Capstone & Industry Portfolio",
        description: "Full lifecycle development, automated CI/CD testing, and industry defense presentation.",
        status: "locked",
        subtopics: ["System Defense", "CI/CD Pipeline", "Production Launch"],
        subjectCode: "CAP101",
      },
    ],
  },
];
