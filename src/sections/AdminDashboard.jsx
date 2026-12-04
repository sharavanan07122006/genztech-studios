import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaCode,
  FaLock,
  FaUserShield,
  FaEye,
  FaEyeSlash,
  FaSignOutAlt,
  FaArrowLeft,
  FaLayerGroup,
  FaPlus,
  FaEdit,
  FaTrash,
  FaCopy,
  FaCheck,
  FaUndo,
  FaTimes,
} from "react-icons/fa";
import { teamMembers as initialTeamMembers } from "../data/teamData";
import { projectsData as initialProjectsData } from "../data/projectsData";

const AUTH_STORAGE_KEY = "genztech_admin_authenticated";
const TEAM_DRAFT_KEY = "genztech_admin_team_draft";
const TEAM_SOURCE_HASH_KEY = "genztech_admin_team_source_hash";
const PROJECTS_DRAFT_KEY = "genztech_admin_projects_draft";
const PROJECTS_SOURCE_HASH_KEY = "genztech_admin_projects_source_hash";

const emptyMemberForm = {
  id: null,
  name: "",
  role: "",
  teamType: "working",
  category: "code",
  image: "/team/",
  bio: "",
  skills: "",
  linkedin: "",
  github: "",
  email: "",
};

const emptyProjectForm = {
  id: "",
  isSample: false,
  title: "",
  category: "Web",
  status: "In Progress",
  summary: "",
  description: "",
  image: "/logo.png",
  technologies: "",
  githubUrl: "",
  liveUrl: "",
  contributors: [],
};

function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem(AUTH_STORAGE_KEY) === "true"
  );
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");

  // Active Admin Tab: "team" | "projects" | "export"
  const [activeTab, setActiveTab] = useState("team");

  const currentTeamSourceHash = JSON.stringify(initialTeamMembers);
  const currentProjectsSourceHash = JSON.stringify(initialProjectsData);

  // Sync automatically if teamData.js was edited in code
  const [teamList, setTeamList] = useState(() => {
    try {
      const savedHash = localStorage.getItem(TEAM_SOURCE_HASH_KEY);
      const savedDraft = localStorage.getItem(TEAM_DRAFT_KEY);

      if (savedHash === currentTeamSourceHash && savedDraft) {
        return JSON.parse(savedDraft);
      }

      localStorage.setItem(TEAM_SOURCE_HASH_KEY, currentTeamSourceHash);
      localStorage.setItem(TEAM_DRAFT_KEY, currentTeamSourceHash);
      return initialTeamMembers;
    } catch {
      return initialTeamMembers;
    }
  });

  // Sync automatically if projectsData.js was edited in code
  const [projectList, setProjectList] = useState(() => {
    try {
      const savedHash = localStorage.getItem(PROJECTS_SOURCE_HASH_KEY);
      const savedDraft = localStorage.getItem(PROJECTS_DRAFT_KEY);

      if (savedHash === currentProjectsSourceHash && savedDraft) {
        return JSON.parse(savedDraft);
      }

      localStorage.setItem(PROJECTS_SOURCE_HASH_KEY, currentProjectsSourceHash);
      localStorage.setItem(PROJECTS_DRAFT_KEY, currentProjectsSourceHash);
      return initialProjectsData;
    } catch {
      return initialProjectsData;
    }
  });

  // Member Form Modal / Drawer State
  const [showMemberForm, setShowMemberForm] = useState(false);
  const [memberForm, setMemberForm] = useState(emptyMemberForm);
  const [isEditingMember, setIsEditingMember] = useState(false);

  // Project Form State
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [projectForm, setProjectForm] = useState(emptyProjectForm);
  const [isEditingProject, setIsEditingProject] = useState(false);

  // Contributor input inside Project Form
  const [contribMemberId, setContribMemberId] = useState("");
  const [contribResponsibility, setContribResponsibility] = useState("");
  const [contribTech, setContribTech] = useState("");

  // Copy feedback
  const [copiedType, setCopiedType] = useState("");

  useEffect(() => {
    localStorage.setItem(TEAM_DRAFT_KEY, JSON.stringify(teamList));
  }, [teamList]);

  useEffect(() => {
    localStorage.setItem(PROJECTS_DRAFT_KEY, JSON.stringify(projectList));
  }, [projectList]);

  const workingCount = teamList.filter((m) => m.teamType === "working").length;
  const supportingCount = teamList.filter(
    (m) => m.teamType === "supporting"
  ).length;

  // =========================
  // AUTH HANDLERS
  // =========================
  const handleLogin = (e) => {
    e.preventDefault();
    setAuthError("");

    const validUsername = import.meta.env.VITE_ADMIN_USERNAME;
    const validPassword = import.meta.env.VITE_ADMIN_PASSWORD;

    if (!validUsername || !validPassword) {
      setAuthError(
        "Admin credentials are not configured in environment variables (.env)."
      );
      return;
    }

    if (username.trim() === validUsername && password === validPassword) {
      sessionStorage.setItem(AUTH_STORAGE_KEY, "true");
      setIsAuthenticated(true);
      setUsername("");
      setPassword("");
    } else {
      setAuthError("Invalid username or password. Please try again.");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    setIsAuthenticated(false);
    setUsername("");
    setPassword("");
    setAuthError("");
  };

  // =========================
  // TEAM CRUD HANDLERS
  // =========================
  const openAddMember = () => {
    setMemberForm(emptyMemberForm);
    setIsEditingMember(false);
    setShowMemberForm(true);
  };

  const openEditMember = (member) => {
    setMemberForm({
      ...member,
      skills: Array.isArray(member.skills) ? member.skills.join(", ") : "",
    });
    setIsEditingMember(true);
    setShowMemberForm(true);
  };

  const handleSaveMember = (e) => {
    e.preventDefault();
    const formattedSkills = memberForm.skills
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (isEditingMember) {
      setTeamList((prev) =>
        prev.map((m) =>
          m.id === memberForm.id
            ? { ...memberForm, skills: formattedSkills }
            : m
        )
      );
    } else {
      const nextId =
        teamList.length > 0 ? Math.max(...teamList.map((m) => m.id)) + 1 : 1;
      setTeamList((prev) => [
        ...prev,
        {
          ...memberForm,
          id: nextId,
          skills: formattedSkills,
        },
      ]);
    }

    setShowMemberForm(false);
    setMemberForm(emptyMemberForm);
  };

  const handleDeleteMember = (id, name) => {
    if (window.confirm(`Delete "${name}" from your admin team list?`)) {
      setTeamList((prev) => prev.filter((m) => m.id !== id));
    }
  };

  const handleResetTeam = () => {
    if (
      window.confirm(
        "Reset team list back to the original src/data/teamData.js values?"
      )
    ) {
      setTeamList(initialTeamMembers);
    }
  };

  // =========================
  // PROJECT CRUD HANDLERS
  // =========================
  const openAddProject = () => {
    setProjectForm(emptyProjectForm);
    setContribMemberId("");
    setContribResponsibility("");
    setContribTech("");
    setIsEditingProject(false);
    setShowProjectForm(true);
  };

  const openEditProject = (project) => {
    setProjectForm({
      ...project,
      technologies: Array.isArray(project.technologies)
        ? project.technologies.join(", ")
        : "",
      contributors: project.contributors || [],
    });
    setContribMemberId("");
    setContribResponsibility("");
    setContribTech("");
    setIsEditingProject(true);
    setShowProjectForm(true);
  };

  const handleAddContributorToProject = () => {
    const parsedId = Number(contribMemberId);
    if (!parsedId || !contribResponsibility.trim()) return;

    const techArray = contribTech
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    setProjectForm((prev) => ({
      ...prev,
      contributors: [
        ...prev.contributors.filter((c) => c.memberId !== parsedId),
        {
          memberId: parsedId,
          responsibility: contribResponsibility.trim(),
          techUsed: techArray,
        },
      ],
    }));

    setContribMemberId("");
    setContribResponsibility("");
    setContribTech("");
  };

  const handleRemoveContributorFromProject = (memberId) => {
    setProjectForm((prev) => ({
      ...prev,
      contributors: prev.contributors.filter((c) => c.memberId !== memberId),
    }));
  };

  const handleSaveProject = (e) => {
    e.preventDefault();
    const formattedTech = projectForm.technologies
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    if (isEditingProject) {
      setProjectList((prev) =>
        prev.map((p) =>
          p.id === projectForm.id
            ? { ...projectForm, technologies: formattedTech }
            : p
        )
      );
    } else {
      const slugId =
        projectForm.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "") +
        "-" +
        Date.now().toString().slice(-4);

      setProjectList((prev) => [
        ...prev,
        {
          ...projectForm,
          id: slugId,
          technologies: formattedTech,
        },
      ]);
    }

    setShowProjectForm(false);
    setProjectForm(emptyProjectForm);
  };

  const handleDeleteProject = (id, title) => {
    if (window.confirm(`Delete project "${title}" from your admin list?`)) {
      setProjectList((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleResetProjects = () => {
    if (
      window.confirm(
        "Reset projects back to the original src/data/projectsData.js values?"
      )
    ) {
      setProjectList(initialProjectsData);
    }
  };

  // =========================
  // EXPORT CODE HELPERS
  // =========================
  const copyExportCode = (type) => {
    const content =
      type === "team"
        ? `export const teamMembers = ${JSON.stringify(teamList, null, 2)};\n`
        : `export const projectsData = ${JSON.stringify(projectList, null, 2)};\n`;

    navigator.clipboard.writeText(content);
    setCopiedType(type);
    setTimeout(() => setCopiedType(""), 2500);
  };

  // =========================
  // LOGIN SCREEN
  // =========================
  if (!isAuthenticated) {
    return (
      <section className="min-h-screen bg-[#050A1B] text-white flex items-center justify-center px-5 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-md rounded-2xl bg-[#0D1428] border border-white/10 p-7 sm:p-8 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="w-12 h-12 rounded-xl bg-blue-600/15 border border-blue-500/30 text-cyan-400 flex items-center justify-center text-xl">
              <FaUserShield aria-hidden="true" />
            </div>

            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <FaArrowLeft aria-hidden="true" />
              Back to Website
            </Link>
          </div>

          <h1 className="text-2xl font-bold text-white mb-1.5">
            Team Admin Access
          </h1>

          <p className="text-gray-400 text-sm mb-6">
            Sign in to manage GenZTech Studios team members and projects.
          </p>

          {authError && (
            <div
              role="alert"
              className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
            >
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-sm font-medium text-gray-300 mb-1.5"
              >
                Username
              </label>
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setAuthError("");
                }}
                placeholder="Enter admin username"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white placeholder:text-gray-500 outline-none focus:border-cyan-400 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-medium text-gray-300 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setAuthError("");
                  }}
                  placeholder="Enter admin password"
                  className="w-full pl-4 pr-11 py-3 rounded-xl bg-slate-950 border border-white/10 text-white placeholder:text-gray-500 outline-none focus:border-cyan-400 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold flex items-center justify-center gap-2 transition-colors duration-200"
            >
              <FaLock className="text-xs" aria-hidden="true" />
              Sign In to Dashboard
            </button>
          </form>
        </motion.div>
      </section>
    );
  }

  // =========================
  // PROTECTED ADMIN WORKSPACE
  // =========================
  return (
    <section className="min-h-screen bg-slate-950 text-white py-10 sm:py-14 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Top Bar */}
        <div className="mb-8 pb-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <FaArrowLeft aria-hidden="true" />
                Public Website
              </Link>
              <span className="text-gray-600">•</span>
              <span className="text-xs text-gray-400 uppercase tracking-wider">
                Private Admin Workspace
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold text-white">
              GenZTech Studios Admin
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Insert, update, and delete team members and project records
              (stored privately in your admin session).
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-sm font-medium w-fit transition-colors"
          >
            <FaSignOutAlt aria-hidden="true" />
            Logout
          </button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-5 rounded-2xl bg-[#0D1428] border border-white/10">
            <p className="text-gray-400 text-xs uppercase tracking-wider">
              Total Members
            </p>
            <p className="text-3xl font-bold text-white mt-1">
              {teamList.length}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0D1428] border border-white/10">
            <p className="text-gray-400 text-xs uppercase tracking-wider">
              Working Team
            </p>
            <p className="text-3xl font-bold text-cyan-400 mt-1">
              {workingCount}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0D1428] border border-white/10">
            <p className="text-gray-400 text-xs uppercase tracking-wider">
              Supporting Team
            </p>
            <p className="text-3xl font-bold text-purple-400 mt-1">
              {supportingCount}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0D1428] border border-white/10">
            <p className="text-gray-400 text-xs uppercase tracking-wider">
              Projects
            </p>
            <p className="text-3xl font-bold text-blue-400 mt-1">
              {projectList.length}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          <button
            type="button"
            onClick={() => setActiveTab("team")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === "team"
                ? "bg-blue-600 text-white"
                : "bg-[#0D1428] text-gray-300 border border-white/10 hover:border-cyan-400/40"
            }`}
          >
            <FaUsers />
            Manage Team ({teamList.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("projects")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === "projects"
                ? "bg-blue-600 text-white"
                : "bg-[#0D1428] text-gray-300 border border-white/10 hover:border-cyan-400/40"
            }`}
          >
            <FaLayerGroup />
            Manage Projects ({projectList.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("export")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === "export"
                ? "bg-blue-600 text-white"
                : "bg-[#0D1428] text-gray-300 border border-white/10 hover:border-cyan-400/40"
            }`}
          >
            <FaCode />
            Export Updated Code
          </button>
        </div>

        {/* =========================
            TAB 1: MANAGE TEAM (CRUD)
        ========================== */}
        {activeTab === "team" && (
          <div className="rounded-2xl bg-[#0D1428] border border-white/10 p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-bold text-white">Team Members</h2>
                <p className="text-gray-400 text-sm">
                  Add new members, switch Working/Supporting tracks, or edit
                  member details.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleResetTeam}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 text-gray-300 hover:text-white text-sm transition-colors"
                >
                  <FaUndo className="text-xs" />
                  Reset Default
                </button>

                <button
                  type="button"
                  onClick={openAddMember}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
                >
                  <FaPlus className="text-xs" />
                  Add Member
                </button>
              </div>
            </div>

            {/* Add / Edit Member Form */}
            {showMemberForm && (
              <form
                onSubmit={handleSaveMember}
                className="mb-8 p-6 rounded-xl bg-slate-950 border border-cyan-500/30 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <h3 className="font-bold text-lg text-cyan-400">
                    {isEditingMember ? "Edit Team Member" : "Add New Team Member"}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowMemberForm(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <FaTimes />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={memberForm.name}
                      onChange={(e) =>
                        setMemberForm({ ...memberForm, name: e.target.value })
                      }
                      placeholder="e.g. Arun Kumar"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D1428] border border-white/10 text-sm text-white outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Role / Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={memberForm.role}
                      onChange={(e) =>
                        setMemberForm({ ...memberForm, role: e.target.value })
                      }
                      placeholder="e.g. Full Stack Developer"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D1428] border border-white/10 text-sm text-white outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Team Assignment *
                    </label>
                    <select
                      value={memberForm.teamType}
                      onChange={(e) =>
                        setMemberForm({
                          ...memberForm,
                          teamType: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D1428] border border-white/10 text-sm text-white outline-none focus:border-cyan-400"
                    >
                      <option value="working">Working Team</option>
                      <option value="supporting">Supporting Team</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Icon Category
                    </label>
                    <select
                      value={memberForm.category}
                      onChange={(e) =>
                        setMemberForm({
                          ...memberForm,
                          category: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D1428] border border-white/10 text-sm text-white outline-none focus:border-cyan-400"
                    >
                      <option value="code">Development (Code)</option>
                      <option value="database">Data / AI (Database)</option>
                      <option value="devops">DevOps / Cloud (Server)</option>
                      <option value="marketing">Marketing / Mobile</option>
                      <option value="design">UI/UX Design</option>
                      <option value="video">Video / Media</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Image Path *
                    </label>
                    <input
                      type="text"
                      required
                      value={memberForm.image}
                      onChange={(e) =>
                        setMemberForm({ ...memberForm, image: e.target.value })
                      }
                      placeholder="/team/member.jpeg"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D1428] border border-white/10 text-sm text-white outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Skills (comma separated) *
                    </label>
                    <input
                      type="text"
                      required
                      value={memberForm.skills}
                      onChange={(e) =>
                        setMemberForm({ ...memberForm, skills: e.target.value })
                      }
                      placeholder="React, Java, Python"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D1428] border border-white/10 text-sm text-white outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      LinkedIn URL
                    </label>
                    <input
                      type="url"
                      value={memberForm.linkedin}
                      onChange={(e) =>
                        setMemberForm({
                          ...memberForm,
                          linkedin: e.target.value,
                        })
                      }
                      placeholder="https://linkedin.com/in/..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D1428] border border-white/10 text-sm text-white outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      GitHub URL
                    </label>
                    <input
                      type="url"
                      value={memberForm.github}
                      onChange={(e) =>
                        setMemberForm({ ...memberForm, github: e.target.value })
                      }
                      placeholder="https://github.com/..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D1428] border border-white/10 text-sm text-white outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={memberForm.email}
                      onChange={(e) =>
                        setMemberForm({ ...memberForm, email: e.target.value })
                      }
                      placeholder="member@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D1428] border border-white/10 text-sm text-white outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    Short Bio *
                  </label>
                  <textarea
                    rows="2"
                    required
                    value={memberForm.bio}
                    onChange={(e) =>
                      setMemberForm({ ...memberForm, bio: e.target.value })
                    }
                    placeholder="Short biography..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D1428] border border-white/10 text-sm text-white outline-none focus:border-cyan-400 resize-none"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowMemberForm(false)}
                    className="px-4 py-2 rounded-lg border border-white/15 text-sm text-gray-300 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-semibold text-white"
                  >
                    {isEditingMember ? "Save Changes" : "Insert Member"}
                  </button>
                </div>
              </form>
            )}

            {/* Members Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-gray-400">
                    <th className="py-3 pr-4">Member</th>
                    <th className="py-3 px-4">Role</th>
                    <th className="py-3 px-4">Team</th>
                    <th className="py-3 px-4">Skills</th>
                    <th className="py-3 pl-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-sm">
                  {teamList.map((member) => (
                    <tr key={member.id} className="hover:bg-white/[0.02]">
                      <td className="py-3.5 pr-4 flex items-center gap-3">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-9 h-9 rounded-full object-cover object-top bg-slate-800"
                        />
                        <span className="font-medium text-white">
                          {member.name}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-gray-300">
                        {member.role}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-md text-xs font-medium capitalize ${
                            member.teamType === "working"
                              ? "bg-cyan-500/15 text-cyan-400"
                              : "bg-purple-500/15 text-purple-400"
                          }`}
                        >
                          {member.teamType}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-gray-400 text-xs">
                        {member.skills.slice(0, 3).join(", ")}
                      </td>
                      <td className="py-3.5 pl-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditMember(member)}
                            aria-label={`Edit ${member.name}`}
                            className="p-2 rounded-lg bg-white/5 hover:bg-blue-600 text-gray-300 hover:text-white transition-colors"
                          >
                            <FaEdit />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleDeleteMember(member.id, member.name)
                            }
                            aria-label={`Delete ${member.name}`}
                            className="p-2 rounded-lg bg-white/5 hover:bg-red-600 text-gray-300 hover:text-white transition-colors"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* =========================
            TAB 2: MANAGE PROJECTS (CRUD)
        ========================== */}
        {activeTab === "projects" && (
          <div className="rounded-2xl bg-[#0D1428] border border-white/10 p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-bold text-white">Team Projects</h2>
                <p className="text-gray-400 text-sm">
                  Insert new projects, update status, and assign individual
                  member contributions.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleResetProjects}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 text-gray-300 hover:text-white text-sm transition-colors"
                >
                  <FaUndo className="text-xs" />
                  Reset Default
                </button>

                <button
                  type="button"
                  onClick={openAddProject}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
                >
                  <FaPlus className="text-xs" />
                  Add Project
                </button>
              </div>
            </div>

            {/* Add / Edit Project Form */}
            {showProjectForm && (
              <form
                onSubmit={handleSaveProject}
                className="mb-8 p-6 rounded-xl bg-slate-950 border border-cyan-500/30 space-y-5"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <h3 className="font-bold text-lg text-cyan-400">
                    {isEditingProject ? "Edit Project" : "Add New Project"}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowProjectForm(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <FaTimes />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Project Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={projectForm.title}
                      onChange={(e) =>
                        setProjectForm({
                          ...projectForm,
                          title: e.target.value,
                        })
                      }
                      placeholder="e.g. AI Accident Hotspot Alert System"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D1428] border border-white/10 text-sm text-white outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Category *
                    </label>
                    <select
                      value={projectForm.category}
                      onChange={(e) =>
                        setProjectForm({
                          ...projectForm,
                          category: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D1428] border border-white/10 text-sm text-white outline-none focus:border-cyan-400"
                    >
                      <option value="Web">Web</option>
                      <option value="Full Stack">Full Stack</option>
                      <option value="Mobile">Mobile</option>
                      <option value="AI / ML">AI / ML</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Status *
                    </label>
                    <select
                      value={projectForm.status}
                      onChange={(e) =>
                        setProjectForm({
                          ...projectForm,
                          status: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D1428] border border-white/10 text-sm text-white outline-none focus:border-cyan-400"
                    >
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                      <option value="Prototype">Prototype</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Technologies (comma separated) *
                    </label>
                    <input
                      type="text"
                      required
                      value={projectForm.technologies}
                      onChange={(e) =>
                        setProjectForm({
                          ...projectForm,
                          technologies: e.target.value,
                        })
                      }
                      placeholder="React, Spring Boot, PostgreSQL"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D1428] border border-white/10 text-sm text-white outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      GitHub Repository URL
                    </label>
                    <input
                      type="url"
                      value={projectForm.githubUrl}
                      onChange={(e) =>
                        setProjectForm({
                          ...projectForm,
                          githubUrl: e.target.value,
                        })
                      }
                      placeholder="https://github.com/..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D1428] border border-white/10 text-sm text-white outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Live Demo URL
                    </label>
                    <input
                      type="url"
                      value={projectForm.liveUrl}
                      onChange={(e) =>
                        setProjectForm({
                          ...projectForm,
                          liveUrl: e.target.value,
                        })
                      }
                      placeholder="https://..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D1428] border border-white/10 text-sm text-white outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Short Card Summary *
                    </label>
                    <textarea
                      rows="2"
                      required
                      value={projectForm.summary}
                      onChange={(e) =>
                        setProjectForm({
                          ...projectForm,
                          summary: e.target.value,
                        })
                      }
                      placeholder="Brief 1-2 sentence overview for the project card..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D1428] border border-white/10 text-sm text-white outline-none focus:border-cyan-400 resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Detailed Description *
                    </label>
                    <textarea
                      rows="2"
                      required
                      value={projectForm.description}
                      onChange={(e) =>
                        setProjectForm({
                          ...projectForm,
                          description: e.target.value,
                        })
                      }
                      placeholder="Full technical description shown inside the modal..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D1428] border border-white/10 text-sm text-white outline-none focus:border-cyan-400 resize-none"
                    />
                  </div>
                </div>

                {/* Assign Individual Member Contributions */}
                <div className="p-4 rounded-xl bg-[#0D1428] border border-white/10">
                  <h4 className="text-sm font-semibold text-white mb-3">
                    Member Contributions ({projectForm.contributors.length})
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-3">
                    <select
                      value={contribMemberId}
                      onChange={(e) => setContribMemberId(e.target.value)}
                      className="md:col-span-3 px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white outline-none"
                    >
                      <option value="">Select Member</option>
                      {teamList.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name}
                        </option>
                      ))}
                    </select>

                    <input
                      type="text"
                      value={contribResponsibility}
                      onChange={(e) => setContribResponsibility(e.target.value)}
                      placeholder="Responsibility (e.g. Backend API development)"
                      className="md:col-span-5 px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white outline-none"
                    />

                    <input
                      type="text"
                      value={contribTech}
                      onChange={(e) => setContribTech(e.target.value)}
                      placeholder="Tech used (e.g. Java, Spring Boot)"
                      className="md:col-span-3 px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white outline-none"
                    />

                    <button
                      type="button"
                      onClick={handleAddContributorToProject}
                      className="md:col-span-1 px-3 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-semibold"
                    >
                      Add
                    </button>
                  </div>

                  {projectForm.contributors.length > 0 && (
                    <div className="space-y-2 mt-3">
                      {projectForm.contributors.map((c) => {
                        const member = teamList.find(
                          (m) => m.id === c.memberId
                        );
                        return (
                          <div
                            key={c.memberId}
                            className="flex items-center justify-between gap-3 px-3.5 py-2 rounded-lg bg-slate-950 border border-white/10 text-xs"
                          >
                            <div>
                              <span className="font-semibold text-cyan-400">
                                {member ? member.name : `Member #${c.memberId}`}
                              </span>{" "}
                              —{" "}
                              <span className="text-gray-300">
                                {c.responsibility}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                handleRemoveContributorFromProject(c.memberId)
                              }
                              className="text-red-400 hover:text-red-300"
                            >
                              Remove
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowProjectForm(false)}
                    className="px-4 py-2 rounded-lg border border-white/15 text-sm text-gray-300 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-semibold text-white"
                  >
                    {isEditingProject ? "Save Project" : "Insert Project"}
                  </button>
                </div>
              </form>
            )}

            {/* Projects List */}
            <div className="space-y-4">
              {projectList.map((project) => (
                <div
                  key={project.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-slate-950/70 border border-white/10"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="px-2.5 py-0.5 rounded bg-cyan-500/15 text-cyan-400 text-xs font-medium">
                        {project.category}
                      </span>
                      <span className="px-2.5 py-0.5 rounded bg-white/5 text-gray-300 text-xs">
                        {project.status}
                      </span>
                      <span className="text-xs text-gray-400">
                        • {project.contributors?.length || 0} Contributors
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm mt-1">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditProject(project)}
                      aria-label={`Edit ${project.title}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-blue-600 text-gray-200 hover:text-white text-xs font-medium transition-colors"
                    >
                      <FaEdit />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleDeleteProject(project.id, project.title)
                      }
                      aria-label={`Delete ${project.title}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-red-600 text-gray-200 hover:text-white text-xs font-medium transition-colors"
                    >
                      <FaTrash />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =========================
            TAB 3: EXPORT UPDATED FILES
        ========================== */}
        {activeTab === "export" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#0D1428] border border-white/10 p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-white">
                  1. Export <code>src/data/teamData.js</code>
                </h3>
                <button
                  type="button"
                  onClick={() => copyExportCode("team")}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
                >
                  {copiedType === "team" ? <FaCheck /> : <FaCopy />}
                  {copiedType === "team" ? "Copied!" : "Copy Code"}
                </button>
              </div>
              <p className="text-gray-400 text-xs mb-4">
                When you are ready to publish your admin edits to the public
                website, copy this code and paste it into{" "}
                <code className="text-cyan-400">src/data/teamData.js</code>.
              </p>
              <pre className="p-4 rounded-xl bg-slate-950 border border-white/10 text-xs text-gray-300 overflow-x-auto max-h-80">
                {`export const teamMembers = ${JSON.stringify(teamList, null, 2)};`}
              </pre>
            </div>

            <div className="rounded-2xl bg-[#0D1428] border border-white/10 p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-white">
                  2. Export <code>src/data/projectsData.js</code>
                </h3>
                <button
                  type="button"
                  onClick={() => copyExportCode("projects")}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
                >
                  {copiedType === "projects" ? <FaCheck /> : <FaCopy />}
                  {copiedType === "projects" ? "Copied!" : "Copy Code"}
                </button>
              </div>
              <p className="text-gray-400 text-xs mb-4">
                Copy this code and paste it into{" "}
                <code className="text-cyan-400">src/data/projectsData.js</code>{" "}
                to publish your new projects and member contributions publicly.
              </p>
              <pre className="p-4 rounded-xl bg-slate-950 border border-white/10 text-xs text-gray-300 overflow-x-auto max-h-80">
                {`export const projectsData = ${JSON.stringify(projectList, null, 2)};`}
              </pre>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default AdminDashboard;