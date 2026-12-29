import { useEffect, useState } from "react";
import { X } from "lucide-react";
const SUBJECTS = [
  "Polity",
  "History",
  "Geography",
  "Mathematics",
  "Science"
];
const TYPES = ["MCQ", "Multiple Select", "True/False"];
const DIFFICULTIES = ["Easy", "Medium", "Hard"];
const EMPTY_FORM = {
  question: "",
  subject: "Polity",
  type: "MCQ",
  difficulty: "Easy"
};
function QuestionFormModal({
  isOpen,
  initialQuestion,
  onClose,
  onSubmit
}) {
  const [values, setValues] = useState(EMPTY_FORM);
  const [error, setError] = useState("");
  const isEditing = Boolean(initialQuestion);
  useEffect(() => {
    if (!isOpen) return;
    if (initialQuestion) {
      setValues({
        question: initialQuestion.question,
        subject: initialQuestion.subject,
        type: initialQuestion.type,
        difficulty: initialQuestion.difficulty
      });
    } else {
      setValues(EMPTY_FORM);
    }
    setError("");
  }, [isOpen, initialQuestion]);
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);
  if (!isOpen) return null;
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!values.question.trim()) {
      setError("Question text is required.");
      return;
    }
    onSubmit({
      ...values,
      question: values.question.trim()
    });
  };
  return <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-[#091d40]/45 p-4 backdrop-blur-[2px]"
    role="dialog"
    aria-modal="true"
    aria-labelledby="question-modal-title"
    onClick={onClose}
  >
      <div
    className="w-full max-w-[480px] rounded-[18px] border border-[#e4ecf7] bg-white p-6 shadow-[0_20px_50px_rgba(9,29,64,0.22)]"
    onClick={(e) => e.stopPropagation()}
  >
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2
    id="question-modal-title"
    className="font-poppins text-[18px] font-bold tracking-[-0.2px] text-[#0f254b]"
  >
            {isEditing ? "Edit Question" : "Add Question"}
          </h2>

          <button
    type="button"
    onClick={onClose}
    aria-label="Close modal"
    className="grid size-8 cursor-pointer place-items-center rounded-full text-[#64748b] transition-colors hover:bg-[#f1f5f9] hover:text-[#0f254b]"
  >
            <X size={18} strokeWidth={2.1} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
    htmlFor="qb-question-text"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
              Question
            </label>
            <textarea
    id="qb-question-text"
    rows={3}
    value={values.question}
    onChange={(e) => {
      setValues((prev) => ({ ...prev, question: e.target.value }));
      if (error) setError("");
    }}
    placeholder="Enter question text..."
    className={`w-full rounded-[10px] border bg-white px-3.5 py-2.5 text-[13.5px] text-[#0f254b] placeholder:text-[#94a3b8] transition focus:outline-none focus:ring-3 ${error ? "border-[#ef4444] focus:border-[#ef4444] focus:ring-[#ef4444]/15" : "border-[#dce5f2] focus:border-[#2563eb] focus:ring-[#2563eb]/15"}`}
  />
            {error ? <p className="mt-1 text-[12px] font-medium text-[#dc2626]">
                {error}
              </p> : null}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
    htmlFor="qb-subject"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
                Subject
              </label>
              <select
    id="qb-subject"
    value={values.subject}
    onChange={(e) => setValues((prev) => ({
      ...prev,
      subject: e.target.value
    }))}
    className="h-[42px] w-full cursor-pointer rounded-[10px] border border-[#dce5f2] bg-white px-3 text-[13px] font-medium text-[#0f254b] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15"
  >
                {SUBJECTS.map((subject) => <option key={subject} value={subject}>
                    {subject}
                  </option>)}
              </select>
            </div>

            <div>
              <label
    htmlFor="qb-type"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
                Type
              </label>
              <select
    id="qb-type"
    value={values.type}
    onChange={(e) => setValues((prev) => ({
      ...prev,
      type: e.target.value
    }))}
    className="h-[42px] w-full cursor-pointer rounded-[10px] border border-[#dce5f2] bg-white px-3 text-[13px] font-medium text-[#0f254b] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15"
  >
                {TYPES.map((type) => <option key={type} value={type}>
                    {type}
                  </option>)}
              </select>
            </div>

            <div>
              <label
    htmlFor="qb-difficulty"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
                Difficulty
              </label>
              <select
    id="qb-difficulty"
    value={values.difficulty}
    onChange={(e) => setValues((prev) => ({
      ...prev,
      difficulty: e.target.value
    }))}
    className="h-[42px] w-full cursor-pointer rounded-[10px] border border-[#dce5f2] bg-white px-3 text-[13px] font-medium text-[#0f254b] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15"
  >
                {DIFFICULTIES.map((difficulty) => <option key={difficulty} value={difficulty}>
                    {difficulty}
                  </option>)}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
    type="button"
    onClick={onClose}
    className="cursor-pointer rounded-[10px] border border-[#dce5f2] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#475569] transition-colors hover:bg-[#f8faff] hover:text-[#0f254b]"
  >
              Cancel
            </button>
            <button
    type="submit"
    className="cursor-pointer rounded-[10px] bg-[linear-gradient(135deg,#2563eb_0%,#1d4ed8_100%)] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_6px_16px_rgba(37,99,235,0.28)] transition-all hover:bg-[linear-gradient(135deg,#1d6ce0_0%,#1e40af_100%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
  >
              {isEditing ? "Save Changes" : "Add Question"}
            </button>
          </div>
        </form>
      </div>
    </div>;
}
export {
  QuestionFormModal
};
