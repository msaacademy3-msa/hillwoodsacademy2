import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  CheckCircle2,
  Loader2,
  Lock,
  LogOut,
  Mail,
  PlusCircle,
  Trash2,
  Users,
} from "lucide-react";
import { PageBanner } from "../components/Layout";
import { PageTransition, Reveal, usePageTitle } from "../components/Motion";
import { buttonClasses, cn } from "../components/ui";
import { SCHOOL } from "../data/school";
import {
  clearSavedAdminKey,
  deleteNoticeById,
  fetchContactMessages,
  fetchInquiries,
  fetchNotices,
  getSavedAdminKey,
  publishNotice,
  setSavedAdminKey,
  updateInquiryStatus,
} from "../lib/api";

const INPUT_CLASS =
  "w-full rounded-lg border border-navy-900/15 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500/60 transition-colors focus:border-crimson-400 focus:outline-none";

const STATUS_OPTIONS = [
  "New Inquiry",
  "Contacted",
  "Visit Scheduled",
  "Enrolled",
];

export default function AdminPage() {
  usePageTitle(`Admin Dashboard | ${SCHOOL.name} — ${SCHOOL.branchName}`);

  const [adminKey, setAdminKey] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [activeTab, setActiveTab] = useState("inquiries");

  const [rows, setRows] = useState([]);
  const [notices, setNotices] = useState([]);
  const [loadState, setLoadState] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [publishSuccess, setPublishSuccess] = useState("");

  const [newNotice, setNewNotice] = useState({
    title: "",
    category: "Admissions",
    badge: "Important",
    date: new Date().toISOString().split("T")[0],
    content: "",
    link: "",
    linkText: "",
    isUrgent: false,
  });

  useEffect(() => {
    const saved = getSavedAdminKey();
    if (saved) {
      setAdminKey(saved);
      setUnlocked(true);
    }
  }, []);

  const handleLock = () => {
    clearSavedAdminKey();
    setUnlocked(false);
    setAdminKey("");
    setRows([]);
  };

  useEffect(() => {
    if (!unlocked) return;
    if (activeTab === "notices") {
      setLoadState("loading");
      setErrorMsg("");
      fetchNotices()
        .then((data) => {
          setNotices(data);
          setLoadState("idle");
        })
        .catch((err) => {
          setErrorMsg(err.message);
          setLoadState("error");
        });
    } else {
      setLoadState("loading");
      setErrorMsg("");
      const fetcher =
        activeTab === "inquiries" ? fetchInquiries : fetchContactMessages;
      fetcher(adminKey)
        .then((data) => {
          setRows(data);
          setLoadState("idle");
        })
        .catch((err) => {
          setErrorMsg(err.message);
          setLoadState("error");
          setRows([]);
          if (
            err.message.toLowerCase().includes("unauthorized") ||
            err.message.toLowerCase().includes("invalid")
          ) {
            handleLock();
          }
        });
    }
  }, [unlocked, activeTab, adminKey]);

  const handleUnlock = (e) => {
    e.preventDefault();
    if (!adminKey.trim()) return;
    setSavedAdminKey(adminKey.trim());
    setUnlocked(true);
  };

  const handlePublishNotice = async (e) => {
    e.preventDefault();
    if (!newNotice.title.trim() || !newNotice.content.trim()) return;
    setLoadState("loading");
    setPublishSuccess("");
    setErrorMsg("");

    try {
      const created = await publishNotice(newNotice, adminKey);
      setNotices((prev) => [created, ...prev]);
      setPublishSuccess("Notice published to MongoDB successfully!");
      setNewNotice({
        title: "",
        category: "Admissions",
        badge: "Important",
        date: new Date().toISOString().split("T")[0],
        content: "",
        link: "",
        linkText: "",
        isUrgent: false,
      });
      setLoadState("idle");
    } catch (err) {
      setErrorMsg(err.message || "Failed to publish notice.");
      setLoadState("idle");
    }
  };

  const handleDeleteNotice = async (id) => {
    if (!window.confirm("Are you sure you want to delete this notice?")) return;
    try {
      await deleteNoticeById(id, adminKey);
      setNotices((prev) => prev.filter((n) => (n._id || n.id) !== id));
    } catch (err) {
      setErrorMsg(err.message || "Failed to delete notice.");
    }
  };

  const handleStatusChange = async (id, nextStatus) => {
    try {
      const updated = await updateInquiryStatus(id, nextStatus, adminKey);
      setRows((prev) =>
        prev.map((row) => (row._id === id ? updated : row))
      );
    } catch (err) {
      setErrorMsg(err.message || "Failed to update status.");
    }
  };

  if (!unlocked) {
    return (
      <PageTransition>
        <div className="flex min-h-[70vh] items-center justify-center bg-parchment-100 px-5 py-20">
          <Reveal>
            <div className="w-full max-w-md rounded-2xl border border-navy-900/8 bg-white p-8 shadow-xl shadow-navy-900/5">
              <div className="mb-8 flex flex-col items-center text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-crimson-50 text-crimson-500">
                  <Lock size={28} strokeWidth={1.5} />
                </div>
                <h1 className="font-display text-2xl font-bold text-navy-900">
                  Admin Access
                </h1>
                <p className="mt-2 text-sm text-ink-500">
                  Enter your secure key to access the Saket Nagar 3rd Branch
                  MongoDB dashboard
                </p>
              </div>

              <form onSubmit={handleUnlock} className="space-y-4">
                <div>
                  <input
                    type="password"
                    placeholder="Enter admin key..."
                    value={adminKey}
                    onChange={(e) => setAdminKey(e.target.value)}
                    className={INPUT_CLASS}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className={buttonClasses("primary", "w-full")}
                >
                  Unlock Dashboard
                </button>
                <p className="text-center font-mono text-[11px] text-ink-500">
                  Default key in <code className="font-semibold">backend/.env</code>:{" "}
                  <span className="font-semibold text-navy-900">
                    hillwoods2025
                  </span>
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-parchment-50">
        <PageBanner
          eyebrow="Dashboard · Saket Nagar 3rd Branch"
          title="Admin Inbox"
          description="Manage MongoDB admission inquiries, contact messages, and live school notices."
        />

        <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
          <Reveal>
            <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-2 rounded-full border border-navy-900/10 bg-white p-1 shadow-sm">
                {[
                  { id: "inquiries", label: "Admissions", icon: Users },
                  { id: "contact", label: "Contact Messages", icon: Mail },
                  {
                    id: "notices",
                    label: `Notice Board (${notices.length})`,
                    icon: Bell,
                  },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        "relative flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-colors",
                        selected
                          ? "text-white"
                          : "text-ink-600 hover:bg-navy-50"
                      )}
                    >
                      {selected && (
                        <motion.span
                          layoutId="admin-tab-pill"
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 28,
                          }}
                          className="absolute inset-0 rounded-full bg-navy-900 shadow-md"
                        />
                      )}
                      <Icon size={16} className="relative z-10" />
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleLock}
                className="flex cursor-pointer items-center gap-2 rounded-full border border-navy-900/10 bg-white px-4 py-2 text-sm font-medium text-crimson-500 shadow-sm transition-colors hover:text-crimson-600 hover:shadow"
              >
                <LogOut size={16} />
                Lock Dashboard
              </button>
            </div>

            {errorMsg && activeTab === "notices" && (
              <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                {errorMsg}
              </div>
            )}

            {activeTab === "notices" ? (
              <div className="space-y-8">
                <div className="rounded-3xl border border-gold-400/30 bg-white p-7 shadow-md sm:p-9">
                  <div className="flex items-center justify-between border-b border-navy-900/8 pb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-400/20 text-gold-700">
                        <PlusCircle size={22} />
                      </div>
                      <div>
                        <h2 className="font-display text-xl font-bold text-navy-950">
                          Upload / Publish New Notice
                        </h2>
                        <p className="text-xs text-ink-500">
                          Notice will be saved to MongoDB and appear on the live
                          Notice Board
                        </p>
                      </div>
                    </div>
                  </div>

                  {publishSuccess && (
                    <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
                      <CheckCircle2 size={18} className="text-emerald-600" />
                      <span>{publishSuccess}</span>
                    </div>
                  )}

                  <form
                    onSubmit={handlePublishNotice}
                    className="mt-6 space-y-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-ink-600">
                          Notice Title *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Annual Sports Meet 2025 Schedule"
                          value={newNotice.title}
                          onChange={(e) =>
                            setNewNotice({
                              ...newNotice,
                              title: e.target.value,
                            })
                          }
                          className={INPUT_CLASS}
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-ink-600">
                          Category
                        </label>
                        <select
                          value={newNotice.category}
                          onChange={(e) =>
                            setNewNotice({
                              ...newNotice,
                              category: e.target.value,
                            })
                          }
                          className={INPUT_CLASS}
                        >
                          <option value="Admissions">Admissions</option>
                          <option value="Academics">Academics</option>
                          <option value="Examination">Examination</option>
                          <option value="Sports">Sports</option>
                          <option value="Events">Events &amp; Celebrations</option>
                          <option value="Holiday">Holiday</option>
                          <option value="General">General Notice</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-ink-600">
                          Date
                        </label>
                        <input
                          type="date"
                          value={newNotice.date}
                          onChange={(e) =>
                            setNewNotice({ ...newNotice, date: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-ink-600">
                          Badge Label
                        </label>
                        <select
                          value={newNotice.badge}
                          onChange={(e) =>
                            setNewNotice({
                              ...newNotice,
                              badge: e.target.value,
                            })
                          }
                          className={INPUT_CLASS}
                        >
                          <option value="Important">Important</option>
                          <option value="New">New</option>
                          <option value="Circular">Circular</option>
                          <option value="Urgent">Urgent</option>
                          <option value="Notice">Notice</option>
                        </select>
                      </div>

                      <div className="flex items-center pt-6">
                        <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-navy-950">
                          <input
                            type="checkbox"
                            checked={newNotice.isUrgent}
                            onChange={(e) =>
                              setNewNotice({
                                ...newNotice,
                                isUrgent: e.target.checked,
                              })
                            }
                            className="h-4 w-4 rounded text-crimson-600 focus:ring-crimson-500"
                          />
                          <span>Highlight as Urgent / Red Badge</span>
                        </label>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-ink-600">
                          Notice Details / Circular Content *
                        </label>
                        <textarea
                          rows={4}
                          required
                          placeholder="Write the complete announcement, timings, guidelines or notice details..."
                          value={newNotice.content}
                          onChange={(e) =>
                            setNewNotice({
                              ...newNotice,
                              content: e.target.value,
                            })
                          }
                          className={INPUT_CLASS}
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-ink-600">
                          Optional Link / Action URL
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. /admissions, /gallery"
                          value={newNotice.link}
                          onChange={(e) =>
                            setNewNotice({ ...newNotice, link: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-ink-600">
                          Link Button Text
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. View Details / Apply Now"
                          value={newNotice.linkText}
                          onChange={(e) =>
                            setNewNotice({
                              ...newNotice,
                              linkText: e.target.value,
                            })
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loadState === "loading"}
                      className={buttonClasses("primary", "mt-4 px-8 py-3")}
                    >
                      {loadState === "loading" ? (
                        <span className="flex items-center gap-2">
                          <Loader2 className="animate-spin" size={16} />{" "}
                          Publishing...
                        </span>
                      ) : (
                        "Publish Notice"
                      )}
                    </button>
                  </form>
                </div>

                <div className="rounded-3xl border border-navy-900/8 bg-white p-7 shadow-sm sm:p-9">
                  <div className="flex items-center justify-between border-b border-navy-900/8 pb-4">
                    <h3 className="font-display text-xl font-bold text-navy-950">
                      Active Published Notices ({notices.length})
                    </h3>
                    <span className="text-xs text-ink-500">Live on homepage</span>
                  </div>

                  <div className="mt-6 divide-y divide-navy-900/8">
                    {notices.map((notice) => {
                      const noticeId = notice._id || notice.id;
                      return (
                        <div
                          key={noticeId}
                          className="flex flex-col gap-4 py-5 sm:flex-row sm:items-start sm:justify-between"
                        >
                          <div className="max-w-3xl">
                            <div className="flex items-center gap-2">
                              <span className="rounded bg-gold-50 px-2 py-0.5 font-mono text-xs font-semibold text-gold-700">
                                {notice.date}
                              </span>
                              <span className="rounded-full border border-navy-900/10 px-2.5 py-0.5 text-xs text-ink-600">
                                {notice.category}
                              </span>
                              {notice.isUrgent && (
                                <span className="rounded-full bg-crimson-600 px-2 py-0.5 text-[10px] font-bold text-white">
                                  Urgent
                                </span>
                              )}
                            </div>
                            <h4 className="mt-2 text-base font-bold text-navy-950">
                              {notice.title}
                            </h4>
                            <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-ink-700">
                              {notice.content}
                            </p>
                            {notice.link && (
                              <div className="mt-2 text-xs font-medium text-crimson-600">
                                Link: {notice.link} (
                                {notice.linkText || "Details"})
                              </div>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => handleDeleteNotice(noticeId)}
                            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-100"
                          >
                            <Trash2 size={14} />
                            Delete
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-navy-900/8 bg-white shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-navy-50 text-xs uppercase tracking-wider text-navy-900">
                      <tr>
                        <th className="px-6 py-4 font-semibold">Date</th>
                        {activeTab === "inquiries" ? (
                          <>
                            <th className="px-6 py-4 font-semibold">Student</th>
                            <th className="px-6 py-4 font-semibold">Parent</th>
                            <th className="px-6 py-4 font-semibold">
                              Grade &amp; Branch
                            </th>
                            <th className="px-6 py-4 font-semibold">Contact</th>
                            <th className="px-6 py-4 font-semibold">Status</th>
                          </>
                        ) : (
                          <>
                            <th className="px-6 py-4 font-semibold">Name</th>
                            <th className="px-6 py-4 font-semibold">Contact</th>
                            <th className="px-6 py-4 font-semibold">Message</th>
                          </>
                        )}
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-navy-900/5">
                      <AnimatePresence mode="wait">
                        {loadState === "loading" ? (
                          <motion.tr
                            key="loading"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                          >
                            <td
                              colSpan={10}
                              className="px-6 py-12 text-center text-ink-500"
                            >
                              <div className="flex items-center justify-center gap-3">
                                <Loader2
                                  className="animate-spin text-crimson-500"
                                  size={20}
                                />
                                Loading records from MongoDB...
                              </div>
                            </td>
                          </motion.tr>
                        ) : loadState === "error" ? (
                          <motion.tr
                            key="error"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                          >
                            <td
                              colSpan={10}
                              className="bg-red-50/50 px-6 py-12 text-center text-red-500"
                            >
                              {errorMsg}
                            </td>
                          </motion.tr>
                        ) : rows.length === 0 ? (
                          <motion.tr
                            key="empty"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                          >
                            <td
                              colSpan={10}
                              className="px-6 py-12 text-center text-ink-500"
                            >
                              <div className="flex flex-col items-center justify-center gap-2">
                                <Mail className="text-ink-300" size={32} />
                                <p>No messages found.</p>
                              </div>
                            </td>
                          </motion.tr>
                        ) : (
                          rows.map((row) => (
                            <motion.tr
                              key={row._id}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="group transition-colors hover:bg-navy-50/50"
                            >
                              <td className="px-6 py-4 whitespace-nowrap text-ink-500">
                                {new Date(row.createdAt).toLocaleDateString(
                                  undefined,
                                  {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                  }
                                )}
                                <div className="mt-1 text-xs text-ink-400">
                                  {new Date(row.createdAt).toLocaleTimeString(
                                    undefined,
                                    { hour: "2-digit", minute: "2-digit" }
                                  )}
                                </div>
                              </td>

                              {activeTab === "inquiries" ? (
                                <>
                                  <td className="px-6 py-4 font-medium text-navy-900">
                                    {row.studentName}
                                  </td>
                                  <td className="px-6 py-4 text-ink-700">
                                    {row.parentName}
                                  </td>
                                  <td className="px-6 py-4">
                                    <span className="inline-flex items-center rounded-md bg-gold-50 px-2.5 py-1 text-xs font-medium text-gold-700 ring-1 ring-inset ring-gold-600/20">
                                      {row.grade}
                                    </span>
                                    <div className="mt-1 text-xs text-ink-500">
                                      {row.branch}
                                    </div>
                                  </td>
                                  <td className="px-6 py-4 text-ink-600">
                                    <div className="mb-1 font-medium text-navy-900">
                                      {row.email}
                                    </div>
                                    <div className="text-xs">{row.phone}</div>
                                  </td>
                                  <td className="px-6 py-4">
                                    <select
                                      value={row.status}
                                      onChange={(e) =>
                                        handleStatusChange(
                                          row._id,
                                          e.target.value
                                        )
                                      }
                                      className="rounded-full border border-green-600/20 bg-green-50 px-3 py-1 text-xs font-medium text-green-700 focus:outline-none"
                                    >
                                      {STATUS_OPTIONS.map((opt) => (
                                        <option key={opt} value={opt}>
                                          {opt}
                                        </option>
                                      ))}
                                    </select>
                                  </td>
                                </>
                              ) : (
                                <>
                                  <td className="px-6 py-4 font-medium text-navy-900">
                                    {row.name}
                                  </td>
                                  <td className="px-6 py-4 text-ink-600">
                                    <div className="mb-1 font-medium text-navy-900">
                                      {row.email}
                                    </div>
                                    <div className="text-xs">
                                      {row.phone || "—"}
                                    </div>
                                  </td>
                                  <td className="max-w-md px-6 py-4 text-ink-700">
                                    <div className="rounded-lg border border-navy-900/5 bg-navy-50/50 p-3 text-sm leading-relaxed">
                                      {row.message}
                                    </div>
                                  </td>
                                </>
                              )}
                            </motion.tr>
                          ))
                        )}
                      </AnimatePresence>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="mt-10 border-t border-navy-900/10 pt-6 text-center font-mono text-xs text-ink-500">
              Admin Portal · {SCHOOL.name} {SCHOOL.branchName} · MongoDB Backend
            </div>
          </Reveal>
        </section>
      </div>
    </PageTransition>
  );
}
