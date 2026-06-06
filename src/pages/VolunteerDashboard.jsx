import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, Globe, ShieldCheck } from "lucide-react";
import { getAuth } from "../lib/authClient";
import VolunteerSidebar from "../components/volunteer/VolunteerSidebar.jsx";
import VolunteerHeader from "../components/volunteer/VolunteerHeader.jsx";
import RequestCard from "../components/volunteer/RequestCard.jsx";
import ProjectCard from "../components/volunteer/ProjectCard.jsx";
import ContributionCard from "../components/volunteer/ContributionCard.jsx";
import SkillTag from "../components/volunteer/SkillTag.jsx";
import AchievementCard from "../components/volunteer/AchievementCard.jsx";
import TrainingCard from "../components/volunteer/TrainingCard.jsx";
import ChatPreview from "../components/volunteer/ChatPreview.jsx";
import VolunteerProfile from "../components/volunteer/VolunteerProfile.jsx";

const projects = [
  {
    title: "Traditional Pottery Collection",
    skills: ["Product Photography", "Branding"],
    duration: "2 Weeks",
    location: "Jaipur",
  },
  {
    title: "Handloom Marketing Campaign",
    skills: ["Social Media Marketing", "Content Creation"],
    duration: "1 Month",
    location: "Delhi",
  },
  {
    title: "Craft Documentation Project",
    skills: ["Videography", "Storytelling"],
    duration: "3 Weeks",
    location: "Remote",
  },
];

const contributions = [
  { label: "Projects Completed", value: "12" },
  { label: "Active Collaborations", value: "4" },
  { label: "Artisans Supported", value: "27" },
  { label: "Volunteer Hours", value: "135" },
];

const skills = [
  "Photography",
  "Videography",
  "Graphic Design",
  "Branding",
  "Marketing",
  "Content Writing",
  "Social Media",
  "UI/UX Design",
];

const achievements = [
  { title: "Gold Contributor", detail: "Volunteer Level" },
  { title: "Community Builder", detail: "Your work strengthens artisan communities." },
  { title: "Photography Expert", detail: "Trusted for product storytelling and visuals." },
  { title: "Creative Designer", detail: "Brings brand clarity to craft stories." },
];

const trainings = [
  "Digital Marketing",
  "Product Photography",
  "Community Building",
  "Cultural Storytelling",
];

const messages = [
  { name: "Anil Kumar", message: "Can you help photograph my pottery collection?" },
  { name: "Radhika Sharma", message: "Thank you for joining our campaign." },
];

export default function VolunteerDashboard() {
  const [activeView] = useState("Volunteer");
  const { user } = getAuth();
  const roleLabel = user?.role ? `${user.role.charAt(0).toUpperCase()}${user.role.slice(1)}` : "Volunteer";

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(6,95,70,0.18),_transparent_28%),linear-gradient(to_bottom,_#f7f3ed,_#eef9f2)] text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-[1700px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 xl:flex-row">
        <aside className="hidden xl:block xl:w-[360px]">
          <VolunteerSidebar />
        </aside>

        <main className="flex-1 space-y-6">
          <div className="xl:hidden">
            <VolunteerSidebar />
          </div>

          <VolunteerHeader />

          <div className="rounded-[2rem] border border-slate-200/80 bg-white/95 p-6 shadow-sm shadow-slate-200/40">
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Welcome Back</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-950">Hello, {roleLabel} 👋</h1>
            <p className="mt-2 text-sm text-slate-600">Your volunteer dashboard is ready. Find projects, collaborate, and support artisans.</p>
          </div>

          <div className="rounded-[2rem] border border-slate-200/80 bg-white/95 p-5 shadow-sm shadow-slate-200/40 sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Switch View</p>
                <h2 className="mt-3 text-2xl font-semibold text-slate-950">Current Selected: {activeView}</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <button className="rounded-full border border-slate-200 bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200">
                  Artisan
                </button>
                <button className="rounded-full border border-slate-200 bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200">
                  Customer
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-[1.25fr,0.95fr]">
            <div className="space-y-6">
              <RequestCard
                name="Anil Kumar"
                role="Artisan"
                message="Anil wants to connect with you."
                count={1}
              />

              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="rounded-[2rem] border border-emerald-100/80 bg-emerald-50 p-8 shadow-sm shadow-emerald-200/40"
              >
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-emerald-900/90">Find a Meaningful Project</p>
                    <h3 className="mt-3 text-3xl font-semibold text-slate-950">Browse available projects posted by talented artisans.</h3>
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-700">
                      Browse available projects posted by talented artisans and lend your skills to a cause that matters.
                    </p>
                  </div>
                  <button className="inline-flex shrink-0 items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                    Browse Projects
                  </button>
                </div>
              </motion.section>

              <section className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Available Projects</p>
                    <h3 className="mt-2 text-2xl font-semibold text-slate-950">Craft collaborations waiting for you</h3>
                  </div>
                </div>
                <div className="grid gap-5 lg:grid-cols-2">
                  {projects.map((project) => (
                    <ProjectCard key={project.title} {...project} />
                  ))}
                </div>
              </section>

              <section className="space-y-5">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Training</p>
                  <h3 className="mt-2 text-2xl font-semibold text-slate-950">Recommended Learning</h3>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  {trainings.map((title) => (
                    <TrainingCard key={title} title={title} />
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-6">
              <div className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40">
                <div className="grid gap-4 sm:grid-cols-2">
                  {contributions.map((item) => (
                    <ContributionCard key={item.label} {...item} />
                  ))}
                </div>
              </div>

              <section className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">My Skills</p>
                    <h3 className="mt-2 text-2xl font-semibold text-slate-950">Skill tags</h3>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  {skills.map((skill) => (
                    <SkillTag key={skill} label={skill} />
                  ))}
                </div>
              </section>

              <section className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Achievements</p>
                    <h3 className="mt-2 text-2xl font-semibold text-slate-950">Volunteer badges</h3>
                  </div>
                </div>
                <div className="mt-5 grid gap-4">
                  {achievements.map((achievement) => (
                    <AchievementCard key={achievement.title} {...achievement} />
                  ))}
                </div>
              </section>

              <ChatPreview name={messages[0].name} message={messages[0].message} />

              <VolunteerProfile completion={85} />

              <section className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Settings Preview</p>
                    <h3 className="mt-2 text-2xl font-semibold text-slate-950">Manage your preferences</h3>
                  </div>
                </div>
                <div className="mt-6 space-y-5">
                  <div className="flex items-center gap-3 rounded-[1.75rem] bg-emerald-50 p-4">
                    <Globe size={24} className="text-emerald-700" />
                    <div>
                      <p className="text-sm font-semibold text-slate-950">Language Selection</p>
                      <p className="text-sm text-slate-600">English, Hindi, Tamil</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-[1.75rem] bg-slate-50 p-4">
                    <Bell size={24} className="text-emerald-700" />
                    <div>
                      <p className="text-sm font-semibold text-slate-950">Notification Preferences</p>
                      <p className="text-sm text-slate-600">Volunteer updates, project invites, and chat alerts</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-[1.75rem] bg-slate-50 p-4">
                    <ShieldCheck size={24} className="text-emerald-700" />
                    <div>
                      <p className="text-sm font-semibold text-slate-950">Account Settings</p>
                      <p className="text-sm text-slate-600">Visibility, security and volunteer details</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>

          <section className="rounded-[2rem] border border-emerald-100/80 bg-emerald-50 p-6 shadow-sm shadow-emerald-200/40">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-emerald-900/90">Community Note</p>
                <h3 className="mt-2 text-2xl font-semibold text-slate-950">Your volunteer journey is shaping a sustainable artisan ecosystem.</h3>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
