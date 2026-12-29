import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Info, X } from "lucide-react";
import { INITIAL_STUDY_MATERIALS } from "../../data/studyMaterialsData";
import { MaterialCategoryTabs } from "./components/MaterialCategoryTabs";
import { MaterialsTable } from "./components/MaterialsTable";
import { StudyMaterialToolbar } from "./components/StudyMaterialToolbar";
import { UploadMaterialModal } from "./components/UploadMaterialModal";
const TAB_TO_TYPE = {
  Notes: "Notes",
  PDFs: "PDF",
  Books: "Book",
  Other: "Other"
};
function StudyMaterialPage() {
  const [materials, setMaterials] = useState(
    INITIAL_STUDY_MATERIALS
  );
  const [activeTab, setActiveTab] = useState("All Material");
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState(null);
  const [deletingMaterial, setDeletingMaterial] = useState(null);
  const [downloadNotice, setDownloadNotice] = useState(null);
  const filteredMaterials = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const targetType = TAB_TO_TYPE[activeTab];
    return materials.filter((item) => {
      if (targetType && item.type !== targetType) {
        return false;
      }
      if (q && !item.title.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [materials, activeTab, searchQuery]);
  useEffect(() => {
    if (!deletingMaterial) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setDeletingMaterial(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [deletingMaterial]);
  useEffect(() => {
    if (!downloadNotice) return;
    const timer = window.setTimeout(() => setDownloadNotice(null), 4e3);
    return () => window.clearTimeout(timer);
  }, [downloadNotice]);
  const handleOpenUploadModal = () => {
    setEditingMaterial(null);
    setIsModalOpen(true);
  };
  const handleOpenEditModal = (material) => {
    setEditingMaterial(material);
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingMaterial(null);
  };
  const handleFormSubmit = (values) => {
    if (editingMaterial) {
      setMaterials(
        (prev) => prev.map(
          (item) => item.id === editingMaterial.id ? {
            ...item,
            title: values.title,
            type: values.type,
            description: values.description,
            fileName: values.fileName || item.fileName,
            size: values.size || item.size,
            uploadedOn: values.uploadedOn || item.uploadedOn
          } : item
        )
      );
    } else {
      const newMaterial = {
        id: `mat-${Date.now()}`,
        ...values
      };
      setMaterials((prev) => [newMaterial, ...prev]);
    }
    handleCloseModal();
  };
  const handleDownload = (material) => {
    setDownloadNotice(
      `Preview mode: "${material.title}" (${material.size}) is ready for download.`
    );
  };
  const handleConfirmDelete = () => {
    if (!deletingMaterial) return;
    const targetId = deletingMaterial.id;
    setMaterials((prev) => prev.filter((item) => item.id !== targetId));
    setDeletingMaterial(null);
  };
  return <main
    className="flex-1 px-5 py-6 sm:px-7"
    aria-label="Study material management"
  >
      <StudyMaterialToolbar
    searchQuery={searchQuery}
    onSearchChange={setSearchQuery}
    onUploadClick={handleOpenUploadModal}
    totalCount={filteredMaterials.length}
  />

      <MaterialCategoryTabs
    activeTab={activeTab}
    onTabChange={setActiveTab}
  />

      {downloadNotice ? <div
    role="status"
    className="mb-4 flex items-center justify-between gap-3 rounded-[12px] border border-[#bfdbfe] bg-[#eef5ff] px-4 py-2.5 text-[13px] font-medium text-[#1e3a8a]"
  >
          <span className="flex items-center gap-2">
            <Info size={16} className="shrink-0 text-[#2563eb]" aria-hidden="true" />
            <span>{downloadNotice}</span>
          </span>
          <button
    type="button"
    onClick={() => setDownloadNotice(null)}
    aria-label="Dismiss message"
    className="grid size-6 shrink-0 cursor-pointer place-items-center rounded-full text-[#1e3a8a] hover:bg-[#dbeafe]"
  >
            <X size={14} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div> : null}

      <MaterialsTable
    materials={filteredMaterials}
    onDownload={handleDownload}
    onEdit={handleOpenEditModal}
    onDelete={setDeletingMaterial}
  />

      <UploadMaterialModal
    isOpen={isModalOpen}
    initialMaterial={editingMaterial}
    onClose={handleCloseModal}
    onSubmit={handleFormSubmit}
  />

      {deletingMaterial ? <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-[#091d40]/45 p-4 backdrop-blur-[2px]"
    role="alertdialog"
    aria-modal="true"
    aria-labelledby="delete-material-title"
    onClick={() => setDeletingMaterial(null)}
  >
          <div
    className="w-full max-w-[400px] rounded-[18px] border border-[#e4ecf7] bg-white p-6 shadow-[0_20px_50px_rgba(9,29,64,0.22)]"
    onClick={(e) => e.stopPropagation()}
  >
            <div className="flex items-start gap-3.5">
              <span
    className="grid size-10 shrink-0 place-items-center rounded-full bg-[#fef2f2] text-[#dc2626] ring-1 ring-[#fecaca]"
    aria-hidden="true"
  >
                <AlertTriangle size={20} strokeWidth={2.1} />
              </span>
              <div>
                <h2
    id="delete-material-title"
    className="font-poppins text-[17px] font-bold text-[#0f254b]"
  >
                  Delete Study Material?
                </h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#64748b]">
                  Are you sure you want to remove{" "}
                  <span className="font-semibold text-[#0f254b]">
                    {deletingMaterial.title}
                  </span>
                  ? This will remove it from the current list.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
    type="button"
    onClick={() => setDeletingMaterial(null)}
    className="cursor-pointer rounded-[10px] border border-[#dce5f2] bg-white px-4 py-2 text-[13px] font-semibold text-[#475569] transition-colors hover:bg-[#f8faff] hover:text-[#0f254b]"
  >
                Cancel
              </button>
              <button
    type="button"
    onClick={handleConfirmDelete}
    className="cursor-pointer rounded-[10px] bg-[#ef4444] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_6px_14px_rgba(239,68,68,0.25)] transition-colors hover:bg-[#dc2626]"
  >
                Delete
              </button>
            </div>
          </div>
        </div> : null}
    </main>;
}
export {
  StudyMaterialPage
};
