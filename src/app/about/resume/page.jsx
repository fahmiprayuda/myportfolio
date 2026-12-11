"use client";

import { motion } from "framer-motion";
import {
    Mail,
    Phone,
    Linkedin,
    Download,
    Briefcase,
    GraduationCap,
    Code2,
} from "lucide-react";

const skills = [
    "React",
    "Next.js",
    "JavaScript",
    "Laravel",
    "MySQL",
    "Tailwind CSS",
    "REST API",
    "Git",
];

const experiences = [
    {
        role: "Fullstack & Frontend Developer",
        company: "Freelance",
        period: "Current",
        description: [
            "Developed and maintained full-stack web applications based on client requirements and business needs.",
            "Built responsive user interfaces using JavaScript, React, Next.js, and Tailwind CSS.",
            "Developed backend services and RESTful APIs using Laravel and PHP; designed and managed relational databases using MySQL.",
            "Integrated frontend applications with backend APIs, covering authentication, CRUD operations, validation, and business logic.",
            "Handled testing, debugging, deployment, maintenance, and direct client communication from requirements through production.",
        ],
        projects: [
            "Warehouse Return Management System",
            "Audit Monitoring System",
            "Rumah Warga",
            "Personal Portfolio Website",
        ],
    },
    {
        role: "Quality Assurance",
        company: "SimpelDesa",
        period: "Jul 2024 – Jun 2025",
        description: [
            "Tested the SimpelDesa web CMS dashboard, a village-government platform used by 800+ villages across Indonesia.",
            "Wrote test cases for login and end-to-end user flows of the core platform and documented them in Confluence.",
            "Executed smoke tests on new builds and regression tests before each release to catch broken features early.",
            "Reported bugs in Jira with steps to reproduce, expected and actual results, and retested each fix.",
            "Checked API endpoints in Postman by sending requests and verifying response data and status codes.",
        ],
    },
    {
        role: "Warehouse Return Administrator",
        company: "Blibli.com",
        period: "Jul 2024 – Jun 2025",
        description: [
            "Processed customer returns by checking item condition against stated return reasons.",
            "Maintained return records and updated internal database systems to ensure data accuracy and up-to-date item status.",
            "Collected, arranged, and entered operational data while maintaining confidentiality in accordance with company policy and regulations.",
        ],
    },
];

const keyProjects = [
    {
        name: "WRMS (Warehouse Return Management System)",
        technology: "Next.js, TypeScript, Prisma, PostgreSQL, Vitest",
        description: ["Building an enterprise reverse-logistics platform (1P, 3P, FBB) using Clean Architecture, Strategy Pattern, and an RMA State Machine.",
            "Implemented barcode/AWB inbound workflows, NextAuth authentication, Zod validation, ACID transactions, and Vitest unit tests.",]

    },
    {
        name: "Audit Internal Monitoring System",
        technology: "Next.js, React, Tailwind CSS, Laravel, PHP, MySQL",
        description: ["Built a web-based audit monitoring system for findings, action plans, due dates, evidence verification, and overdue tracking.",
            "Implemented dashboard reporting, status workflows, department tracking, notifications, and audit trail via RESTful APIs.",]

    },
    {
        name: "Rumah Warga — Cluster & Residential Management App",
        technology: "Next.js, TypeScript, Prisma, PostgreSQL, Vitest",
        description: ["Developing a full-stack cluster management app covering resident/household (KK) records, block/unit tracking, dues & printable receipts.",
            "Implemented Next.js frontend with TypeScript, Prisma ORM, PostgreSQL database, and Vitest unit tests.",
            "Built RESTful APIs with Laravel backend, including authentication, authorization, and data validation.",]

    },
    {
        name: "Ava Eats — Frozen Food Catering E-Commerce & POS Platform",
        technology: "Next.js, React, Tailwind CSS, FastAPI (Python), PostgreSQL",
        description: ["Built a decoupled catering e-commerce & POS platform with GPS address pinpointing (Leaflet), dynamic promos, and Midtrans Snap (QRIS/VA)",
            "Implemented a FastAPI backend with PostgreSQL database, including authentication, authorization, and data validation.",
            "Developed a Next.js frontend with React and Tailwind CSS, including responsive design, dynamic components, and state management.",
            "Integrated real-time order tracking, stock deduction, and thermal receipt printing for the admin & kitchen POS dashboard.",
            "Developed an admin & kitchen POS dashboard with real-time order tracking, stock deduction, and thermal receipt printing."],

    },
];

const internships = [
    {
        company: "SMA Negeri 1 Ciamis",
        role: "Library Administration",
    },
    {
        company: "EKG Mart Ciamis",
        role: "Design & Development of Web-Based Inventory Information System",
    },
];

export default function ResumePage() {
    return (<main className="relative min-h-screen overflow-hidden bg-white dark:bg-black text-gray-800 dark:text-gray-200">

        {/* BACKGROUND GLOW */}
        <div className="absolute inset-0 -z-10 opacity-40 blur-3xl bg-gradient-to-tr from-blue-500 via-cyan-400 to-purple-500" />

        <div className="max-w-6xl mx-auto px-6 py-28 space-y-24">

            {/* HERO */}
            <section className="text-center space-y-8">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-600 dark:text-cyan-400">
                        <Code2 size={16} />
                        Resume
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="
          text-5xl md:text-7xl
          font-extrabold
          tracking-tight
          bg-gradient-to-r
          from-blue-600
          via-cyan-400
          to-purple-500
          bg-clip-text
          text-transparent
        "
                >
                    Fahmi Prayuda
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-xl font-medium text-gray-700 dark:text-gray-300"
                >
                    Full Stack Developer | Quality Assurance | Python, PHP, Typescript, Playwright, React, Next.js, Laravel, MySQL
                </motion.p>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400 leading-relaxed"
                >
                    Experienced in responsive frontend development, RESTful APIs, database-driven applications, authentication, API integration, and end-to-end workflows from requirements through deployment and maintenance. Actively leverages AI-assisted development workflows (Vibe Engineering) to accelerate prototyping, coding, and debugging. Additional hands-on experience in manual Quality Assurance for web applications, API testing with Postman, Jira bug reporting, and Playwright test automation (learning).
                </motion.p>

                {/* CONTACT */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-wrap justify-center gap-4 text-sm"
                >
                    <a
                        href="mailto:prayuda.fahmi@gmail.com"
                        className="inline-flex items-center gap-2 rounded-full border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 px-4 py-2 backdrop-blur-xl hover:border-cyan-400 transition"
                    >
                        <Mail size={16} />
                        prayuda.fahmi@gmail.com
                    </a>

                    <a
                        href="tel:+682213232456"
                        className="inline-flex items-center gap-2 rounded-full border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 px-4 py-2 backdrop-blur-xl hover:border-cyan-400 transition"
                    >
                        <Phone size={16} />
                        +682213232456
                    </a>

                    <a
                        href="https://www.linkedin.com/in/fahmi-prayuda/"
                        target="_blank"
                        className="inline-flex items-center gap-2 rounded-full border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 px-4 py-2 backdrop-blur-xl hover:border-cyan-400 transition"
                    >
                        <Linkedin size={16} />
                        LinkedIn
                    </a>
                </motion.div>

                {/* DOWNLOAD CV */}
                <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    href="/cv/resume.fahmi.prayuda.pdf"
                    download="resume.fahmi.prayuda.pdf"
                    className="
          inline-flex items-center gap-2
          rounded-full
          bg-gradient-to-r
          from-blue-600
          via-cyan-500
          to-purple-500
          px-7 py-3
          font-semibold
          text-white
          shadow-lg
          shadow-cyan-500/20
        "
                >
                    <Download size={18} />
                    Download CV
                </motion.a>

            </section>


            {/* EXPERIENCE */}
            <section>

                <div className="flex items-center gap-3 mb-10">
                    <div className="rounded-xl bg-blue-500/10 p-3 text-blue-500">
                        <Briefcase size={22} />
                    </div>

                    <h2 className="text-3xl font-bold">
                        Experience
                    </h2>
                </div>

                <div className="space-y-8">

                    {experiences.map((experience, index) => (
                        <motion.article
                            key={`${experience.company}-${experience.role}`}
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="
              relative
              rounded-3xl
              border border-gray-200/70 dark:border-white/10
              bg-white/60 dark:bg-white/5
              backdrop-blur-xl
              p-8
              shadow-lg
            "
                        >
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">

                                <div>
                                    <h3 className="text-xl font-bold">
                                        {experience.role}
                                    </h3>

                                    <p className="mt-1 font-medium text-cyan-600 dark:text-cyan-400">
                                        {experience.company}
                                    </p>
                                </div>

                                <span className="
                w-fit
                rounded-full
                bg-gray-100 dark:bg-white/10
                px-4 py-1
                text-sm
                text-gray-600 dark:text-gray-400
              ">
                                    {experience.period}
                                </span>

                            </div>

                            {Array.isArray(experience.description) ? (
                                <ul className="mt-5 list-disc pl-5 space-y-2 leading-7 text-gray-600 dark:text-gray-400">
                                    {experience.description.map((item, idx) => (
                                        <li key={idx}>{item}</li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="mt-5 leading-7 text-gray-600 dark:text-gray-400 whitespace-pre-line">
                                    {experience.description}
                                </p>
                            )}


                            {experience.projects && (
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {experience.projects.map((project) => (
                                        <span
                                            key={project}
                                            className="
                      rounded-full
                      bg-gradient-to-r from-blue-600 to-cyan-500
                      px-4 py-2
                      text-xs font-semibold
                      text-white
                    "
                                        >
                                            {project}
                                        </span>
                                    ))}
                                </div>
                            )}

                        </motion.article>
                    ))}

                </div>
            </section>


            {/* Key Projects */}
            <section>

                <div className="flex items-center gap-3 mb-10">
                    <div className="rounded-xl bg-purple-500/10 p-3 text-purple-500">
                        <Code2 size={22} />
                    </div>

                    <h2 className="text-3xl font-bold">
                        Key Projects
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6">

                    {keyProjects.map((project, index) => (
                        <motion.div
                            key={project.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="
              rounded-3xl
              border border-gray-200/70 dark:border-white/10
              bg-white/60 dark:bg-white/5
              backdrop-blur-xl
              p-7
              shadow-lg
            "
                        >
                            <h3 className="font-bold text-lg">
                                {project.name}
                            </h3>

                            <p className="mt-1 font-medium text-cyan-600 dark:text-cyan-400">
                                {project.technology}
                            </p>

                            {Array.isArray(project.description) ? (
                                <ul className="mt-2 list-disc pl-5 space-y-2 leading-7 text-gray-600 dark:text-gray-400">
                                    {project.description.map((item, idx) => (
                                        <li key={idx}>{item}</li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="mt-2 text-gray-600 dark:text-gray-400">
                                    {project.description}
                                </p>
                            )}

                        </motion.div>
                    ))}

                </div>
            </section>


            {/* INTERNSHIP */}
            <section>

                <div className="flex items-center gap-3 mb-10">
                    <div className="rounded-xl bg-purple-500/10 p-3 text-purple-500">
                        <Briefcase size={22} />
                    </div>

                    <h2 className="text-3xl font-bold">
                        Internship Experience
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6">

                    {internships.map((internship, index) => (
                        <motion.div
                            key={internship.company}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="
              rounded-3xl
              border border-gray-200/70 dark:border-white/10
              bg-white/60 dark:bg-white/5
              backdrop-blur-xl
              p-7
              shadow-lg
            "
                        >
                            <h3 className="font-bold text-lg">
                                {internship.company}
                            </h3>

                            <p className="mt-2 text-gray-600 dark:text-gray-400">
                                {internship.role}
                            </p>
                        </motion.div>
                    ))}

                </div>
            </section>

            {/* SKILLS */}
            <section>

                <div className="flex items-center gap-3 mb-10">
                    <div className="rounded-xl bg-cyan-500/10 p-3 text-cyan-500">
                        <Code2 size={22} />
                    </div>

                    <h2 className="text-3xl font-bold">
                        Skills
                    </h2>
                </div>

                <div className="flex flex-wrap gap-3">

                    {skills.map((skill) => (
                        <span
                            key={skill}
                            className="
              rounded-full
              bg-gradient-to-r
              from-blue-600
              to-cyan-500
              px-5 py-2.5
              text-sm font-semibold
              text-white
              shadow-md
              transition
              hover:scale-105
            "
                        >
                            {skill}
                        </span>
                    ))}

                </div>
            </section>

            {/* EDUCATION */}
            <section>

                <div className="flex items-center gap-3 mb-10">
                    <div className="rounded-xl bg-blue-500/10 p-3 text-blue-500">
                        <GraduationCap size={22} />
                    </div>

                    <h2 className="text-3xl font-bold">
                        Education
                    </h2>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="
          rounded-3xl
          border border-gray-200/70 dark:border-white/10
          bg-white/60 dark:bg-white/5
          backdrop-blur-xl
          p-8
          shadow-lg
        "
                >
                    <h3 className="text-xl font-bold">
                        Universitas Jenderal Soedirman
                    </h3>

                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Bachelor of Computer Professional — Systems Information and Multimedia
                    </p>
                </motion.div>
            </section>

            {/* CTA */}
            <section className="text-center pt-6">

                <p className="mb-4 text-gray-600dark:text-gray-400">
                    Interested in working together? Feel free to get in touch.
                </p>

                <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    href="/#contact"
                    className="inline-block px-10 py-4 rounded-full text-lg font-semibold bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-500 text-white shadow-xl"
                >
                    Let’s Work Together
                </motion.a>

            </section>

        </div>
    </main>

    );
}
