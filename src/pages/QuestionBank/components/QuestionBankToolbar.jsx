import { Plus, Search, Upload, X } from "lucide-react";
const SUBJECT_OPTIONS = [
  "Polity",
  "History",
  "Geography",
  "Mathematics",
  "Science"
];
const TYPE_OPTIONS = ["MCQ", "Multiple Select", "True/False"];
const DIFFICULTY_OPTIONS = ["Easy", "Medium", "Hard"];
const selectClasses = "h-[42px] w-full cursor-pointer rounded-[11px] border border-[#dce5f2] bg-white px-3.5 text-[13px] font-medium text-[#0f254b] shadow-[0_2px_10px_rgba(15,37,75,0.04)] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15 lg:w-[165px]";
function QuestionBankToolbar({
  subjectFilter,
  typeFilter,
  difficultyFilter,
  searchQuery,
  onSubjectChange,
  onTypeChange,
  onDifficultyChange,
  onSearchChange,
  onAddQuestionClick,
  onImportQuestionsClick
}) {
  return <div className="mb-5 space-y-5">
      {
    /* Page Header */
  }
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-poppins text-[22px] font-bold leading-tight tracking-[-0.4px] text-[#0f254b] sm:text-[25px]">
            Question Bank
          </h1>
          <p className="mt-1 text-[13px] font-normal leading-relaxed text-[#64748b]">
            Create and manage questions for your tests.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
    type="button"
    onClick={onAddQuestionClick}
    className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[11px] bg-[linear-gradient(135deg,#2563eb_0%,#1d4ed8_100%)] px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_6px_16px_rgba(37,99,235,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[linear-gradient(135deg,#1d6ce0_0%,#1e40af_100%)] hover:shadow-[0_10px_22px_rgba(37,99,235,0.34)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
  >
            <Plus size={17} strokeWidth={2.4} aria-hidden="true" />
            <span>Add Question</span>
          </button>

          <button
    type="button"
    onClick={onImportQuestionsClick}
    className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[11px] border border-[#cbd9ee] bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#1e3a6d] shadow-[0_2px_10px_rgba(15,37,75,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#93c5fd] hover:bg-[#f4f8ff] hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
  >
            <Upload size={16} strokeWidth={2.2} aria-hidden="true" />
            <span>Import Questions</span>
          </button>
        </div>
      </div>

      {
    /* Filter & Search Row */
  }
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:flex-row lg:items-center">
        <select
    value={subjectFilter}
    onChange={(e) => onSubjectChange(e.target.value)}
    aria-label="Filter by subject"
    className={selectClasses}
  >
          <option value="All">All Subjects</option>
          {SUBJECT_OPTIONS.map((subject) => <option key={subject} value={subject}>
              {subject}
            </option>)}
        </select>

        <select
    value={typeFilter}
    onChange={(e) => onTypeChange(e.target.value)}
    aria-label="Filter by question type"
    className={selectClasses}
  >
          <option value="All">All Types</option>
          {TYPE_OPTIONS.map((type) => <option key={type} value={type}>
              {type}
            </option>)}
        </select>

        <select
    value={difficultyFilter}
    onChange={(e) => onDifficultyChange(e.target.value)}
    aria-label="Filter by difficulty"
    className={selectClasses}
  >
          <option value="All">All Difficulty</option>
          {DIFFICULTY_OPTIONS.map((difficulty) => <option key={difficulty} value={difficulty}>
              {difficulty}
            </option>)}
        </select>

        <label className="flex h-[42px] w-full items-center gap-2.5 rounded-[11px] border border-[#dce5f2] bg-white px-3.5 shadow-[0_2px_10px_rgba(15,37,75,0.04)] transition duration-200 focus-within:border-[#2563eb] focus-within:ring-3 focus-within:ring-[#2563eb]/15 lg:flex-1">
          <Search
    size={16}
    strokeWidth={2}
    className="shrink-0 text-[#7b8ca8]"
    aria-hidden="true"
  />
          <input
    type="search"
    value={searchQuery}
    onChange={(e) => onSearchChange(e.target.value)}
    placeholder="Search questions..."
    aria-label="Search questions"
    className="w-full min-w-0 bg-transparent text-[13px] text-[#0f254b] placeholder:text-[#7c8da8] focus:outline-none"
  />
          {searchQuery ? <button
    type="button"
    onClick={() => onSearchChange("")}
    aria-label="Clear search"
    className="grid size-6 shrink-0 cursor-pointer place-items-center rounded-full text-[#7b8ca8] transition-colors hover:bg-[#f1f5f9] hover:text-[#0f254b]"
  >
              <X size={14} strokeWidth={2.2} aria-hidden="true" />
            </button> : null}
        </label>
      </div>
    </div>;
}
export {
  QuestionBankToolbar
};
