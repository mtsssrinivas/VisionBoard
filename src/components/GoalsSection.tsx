import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  Check,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type { CategoryMeta, GoalItem, VisionCategory } from '../types/vision';

interface GoalsSectionProps {
  goals: GoalItem[];
  categories: CategoryMeta[];
  onAddGoal: (goal: Omit<GoalItem, 'id'>) => void;
  onUpdateGoal: (goal: GoalItem) => void;
  onDeleteGoal: (id: string) => void;
}

function formatTargetDate(dateStr: string): string {
  if (!dateStr) return 'Open timeline';
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(d);
}

export function GoalsSection({
  goals,
  categories,
  onAddGoal,
  onUpdateGoal,
  onDeleteGoal,
}: GoalsSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<GoalItem | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<VisionCategory>('Career & Success');
  const [targetDate, setTargetDate] = useState('2027-06-30');
  const [progress, setProgress] = useState(25);
  const [notes, setNotes] = useState('');

  const completedCount = goals.filter((g) => g.completed || g.progress === 100).length;
  const averageProgress =
    goals.length > 0
      ? Math.round(goals.reduce((acc, g) => acc + g.progress, 0) / goals.length)
      : 0;

  const openCreate = () => {
    setEditingGoal(null);
    setTitle('');
    setCategory('Career & Success');
    setTargetDate('2027-06-30');
    setProgress(20);
    setNotes('');
    setModalOpen(true);
  };

  const openEdit = (goal: GoalItem) => {
    setEditingGoal(goal);
    setTitle(goal.title);
    setCategory(goal.category);
    setTargetDate(goal.targetDate);
    setProgress(goal.progress);
    setNotes(goal.notes ?? '');
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const isCompleted = progress >= 100;
    if (editingGoal) {
      onUpdateGoal({
        ...editingGoal,
        title: title.trim(),
        category,
        targetDate,
        progress,
        completed: isCompleted,
        notes: notes.trim(),
      });
    } else {
      onAddGoal({
        title: title.trim(),
        category,
        targetDate,
        progress,
        completed: isCompleted,
        notes: notes.trim(),
      });
    }
    setModalOpen(false);
  };

  const toggleCompleted = (goal: GoalItem) => {
    const nextDone = !goal.completed;
    onUpdateGoal({
      ...goal,
      completed: nextDone,
      progress: nextDone ? 100 : Math.min(goal.progress, 80),
    });
  };

  return (
    <section
      id="my-goals"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      aria-labelledby="goals-heading"
    >
      {/* Header with overall gentle progress indicator */}
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-editorial text-[19px] italic text-[#6D9FC5]">
            Turning vision into rhythm
          </p>
          <h2
            id="goals-heading"
            className="font-display mt-1 text-3xl font-medium tracking-[-0.015em] text-[#263747] sm:text-4xl"
          >
            My Goals
          </h2>
          <p className="mt-2 max-w-xl text-[14.5px] font-light text-[#8996A1]">
            Gentle milestones aligned with your vision board. Slide to adjust progress,
            mark wins complete, or add a new intention.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="glass-surface flex items-center gap-4 rounded-2xl px-5 py-3 shadow-[0_10px_28px_rgba(38,55,71,0.06)]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.1em] text-[#8996A1]">
                Overall
              </p>
              <p className="font-display text-2xl font-medium text-[#263747]">
                {averageProgress}%
              </p>
            </div>
            <div className="h-8 w-px bg-[#DCEBFA]" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.1em] text-[#8996A1]">
                Completed
              </p>
              <p className="font-display text-2xl font-medium text-[#263747]">
                {completedCount}/{goals.length}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-full bg-[#263747] px-5 py-3 text-[13px] font-medium text-white shadow-[0_10px_24px_rgba(38,55,71,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#31465A] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>New Goal</span>
          </button>
        </div>
      </div>

      {/* Goals list */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {goals.map((goal) => {
          const isDone = goal.completed || goal.progress >= 100;
          return (
            <motion.article
              key={goal.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`rounded-[26px] p-6 transition-all duration-300 ${
                isDone
                  ? 'bg-gradient-to-br from-[#FBF5DE] via-white to-[#DCEBFA]/45 shadow-dream'
                  : 'bg-white shadow-dream hover:shadow-dream-lg'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => toggleCompleted(goal)}
                    aria-label={isDone ? 'Mark goal as in progress' : 'Mark goal completed'}
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-300 cursor-pointer ${
                      isDone
                        ? 'bg-[#6D9FC5] text-white shadow-[0_4px_12px_rgba(109,159,197,0.35)]'
                        : 'bg-[#F8F9F6] ring-1 ring-[#B9D9F2] hover:bg-[#DCEBFA]/60'
                    }`}
                  >
                    {isDone && <Check className="h-3.5 w-3.5" strokeWidth={2.4} />}
                  </button>

                  <div>
                    <span className="inline-flex rounded-full bg-[#DCEBFA]/65 px-2.5 py-0.5 text-[10.5px] font-medium tracking-[0.06em] uppercase text-[#263747]/80">
                      {goal.category}
                    </span>
                    <h3
                      className={`font-display mt-1.5 text-[19px] font-medium leading-snug ${
                        isDone ? 'text-[#263747]/70 line-through decoration-[#6D9FC5]/50' : 'text-[#263747]'
                      }`}
                    >
                      {goal.title}
                    </h3>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEdit(goal)}
                    aria-label={`Edit ${goal.title}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-[#8996A1] transition-colors hover:bg-[#F8F9F6] hover:text-[#263747] cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteGoal(goal.id)}
                    aria-label={`Delete ${goal.title}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-[#8996A1] transition-colors hover:bg-[#FDF2F2] hover:text-[#9B4D54] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {goal.notes && (
                <p className="mt-2.5 pl-9 text-[13px] font-light leading-relaxed text-[#8996A1]">
                  {goal.notes}
                </p>
              )}

              {/* Progress bar + interactive slider */}
              <div className="mt-5 pl-9">
                <div className="mb-2 flex items-center justify-between text-[12px]">
                  <span className="inline-flex items-center gap-1.5 text-[#8996A1]">
                    <Calendar className="h-3.5 w-3.5 text-[#6D9FC5]" />
                    <span>{formatTargetDate(goal.targetDate)}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium tabular-nums text-[#263747]">
                    {isDone && <Sparkles className="h-3 w-3 text-[#C9A84C]" />}
                    {goal.progress}%
                  </span>
                </div>

                <div className="relative flex h-5 items-center">
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EEF2F5]">
                    <motion.div
                      initial={false}
                      animate={{ width: `${Math.min(100, Math.max(0, goal.progress))}%` }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full"
                      style={{
                        background: isDone
                          ? 'linear-gradient(90deg, #F8E8AE 0%, #6D9FC5 100%)'
                          : 'linear-gradient(90deg, #B9D9F2 0%, #6D9FC5 100%)',
                      }}
                    />
                  </div>

                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={goal.progress}
                    aria-label={`Update progress for ${goal.title}`}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      onUpdateGoal({
                        ...goal,
                        progress: val,
                        completed: val >= 100,
                      });
                    }}
                    className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent accent-[#6D9FC5] opacity-80 transition-opacity hover:opacity-100"
                  />
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Add / Edit Goal Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#263747]/35 p-4 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onSubmit={handleSubmit}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[30px] bg-[#F8F9F6] p-6 shadow-dream-lg sm:p-8"
            >
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="font-editorial text-[16px] italic text-[#6D9FC5]">
                    {editingGoal ? 'Refine milestone' : 'Set a gentle intention'}
                  </p>
                  <h3 className="font-display text-2xl font-medium text-[#263747]">
                    {editingGoal ? 'Edit Goal' : 'Add a New Goal'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close goal modal"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#8996A1] shadow-sm hover:text-[#263747] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-[12px] font-medium text-[#263747]/80">
                    Goal title
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Launch my signature digital guide"
                    className="w-full rounded-2xl bg-white px-4 py-2.5 text-[14px] text-[#263747] shadow-[0_2px_10px_rgba(38,55,71,0.04)] outline-none ring-1 ring-[#DCEBFA] focus:ring-[#6D9FC5]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[12px] font-medium text-[#263747]/80">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as VisionCategory)}
                      className="w-full rounded-2xl bg-white px-4 py-2.5 text-[14px] text-[#263747] shadow-[0_2px_10px_rgba(38,55,71,0.04)] outline-none ring-1 ring-[#DCEBFA] focus:ring-[#6D9FC5]"
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[12px] font-medium text-[#263747]/80">
                      Target date
                    </label>
                    <input
                      type="date"
                      value={targetDate}
                      onChange={(e) => setTargetDate(e.target.value)}
                      className="w-full rounded-2xl bg-white px-4 py-2.5 text-[14px] text-[#263747] shadow-[0_2px_10px_rgba(38,55,71,0.04)] outline-none ring-1 ring-[#DCEBFA] focus:ring-[#6D9FC5]"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-[12px]">
                    <span className="font-medium text-[#263747]/80">Progress</span>
                    <span className="font-medium tabular-nums text-[#6D9FC5]">
                      {progress}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={progress}
                    onChange={(e) => setProgress(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer accent-[#6D9FC5]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[12px] font-medium text-[#263747]/80">
                    Notes (optional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="First gentle step toward this goal..."
                    className="w-full resize-none rounded-2xl bg-white px-4 py-2.5 text-[14px] text-[#263747] shadow-[0_2px_10px_rgba(38,55,71,0.04)] outline-none ring-1 ring-[#DCEBFA] focus:ring-[#6D9FC5]"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full bg-white px-5 py-2.5 text-[13px] font-medium text-[#8996A1] shadow-sm hover:text-[#263747] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#263747] px-6 py-2.5 text-[13px] font-medium text-white shadow-[0_8px_20px_rgba(38,55,71,0.16)] transition-all hover:bg-[#31465A] cursor-pointer"
                >
                  {editingGoal ? 'Save Changes' : 'Save Goal'}
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
