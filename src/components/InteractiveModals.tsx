import { useEffect, useState } from 'react';
import {
  BOARDS_CHECKLIST,
  CAP_DOCUMENTS,
  PCB_CHAPTERS,
  PCM_CHAPTERS,
  STUDY_VAULT_ITEMS,
  TARGET_INSTITUTES,
} from '../data/platformData';

export type ModalKind =
  | 'cet-strategy'
  | 'boards-strategy'
  | 'study-vault'
  | 'counselling'
  | 'guide-cet'
  | 'guide-boards'
  | null;

interface InteractiveModalsProps {
  activeModal: ModalKind;
  onClose: () => void;
  onPrefillContact: (topicMessage: string) => void;
}

export function InteractiveModals({
  activeModal,
  onClose,
  onPrefillContact,
}: InteractiveModalsProps) {
  const [cetStream, setCetStream] = useState<'PCM' | 'PCB'>('PCM');
  const [vaultSubject, setVaultSubject] = useState<string>('All');
  const [vaultCategory, setVaultCategory] = useState<string>('All');
  const [expandedVaultId, setExpandedVaultId] = useState<string | null>('vault-phy-rotational');

  const [completedBoards, setCompletedBoards] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('mhtcet_boards_done');
      return saved ? JSON.parse(saved) : ['phy-derivations'];
    } catch {
      return ['phy-derivations'];
    }
  });

  const [checkedDocs, setCheckedDocs] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('mhtcet_cap_docs');
      return saved ? JSON.parse(saved) : ['doc-10-12', 'doc-domicile'];
    } catch {
      return ['doc-10-12', 'doc-domicile'];
    }
  });

  const [bookmarkedVault, setBookmarkedVault] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('mhtcet_vault_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!activeModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, onClose]);

  const toggleBoardsItem = (id: string) => {
    setCompletedBoards((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('mhtcet_boards_done', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const toggleCapDoc = (id: string) => {
    setCheckedDocs((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('mhtcet_cap_docs', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const toggleBookmark = (id: string) => {
    setBookmarkedVault((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('mhtcet_vault_bookmarks', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  if (!activeModal) return null;

  const filteredVault = STUDY_VAULT_ITEMS.filter((item) => {
    const matchSubject = vaultSubject === 'All' || item.subject === vaultSubject;
    const matchCategory = vaultCategory === 'All' || item.category === vaultCategory;
    return matchSubject && matchCategory;
  });

  const chapters = cetStream === 'PCM' ? PCM_CHAPTERS : PCB_CHAPTERS;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-surface-low/85 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-surface border border-outline flex flex-col">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-surface-low border-b border-outline px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-label-sm text-teal uppercase">
              {activeModal === 'cet-strategy' && 'Core Track · MHT-CET 2027'}
              {activeModal === 'boards-strategy' && 'HSC Class 12 · Board Prep'}
              {activeModal === 'study-vault' && 'Study Material Vault'}
              {activeModal === 'counselling' && 'CAP Rounds 1, 2 & 3'}
              {activeModal === 'guide-cet' && 'Study Guide · MHT-CET · 6 min read'}
              {activeModal === 'guide-boards' && 'Study Guide · 12th Boards · 5 min read'}
            </span>
            <h2 id="modal-title" className="font-headline text-title-lg text-on-surface">
              {activeModal === 'cet-strategy' && 'MHT-CET 2027 Strategy & Paper Order'}
              {activeModal === 'boards-strategy' && '12th HSC Boards Strategy & Checklist'}
              {activeModal === 'study-vault' && 'Formula Sheets, Shift PYQs & Notes'}
              {activeModal === 'counselling' && 'Admission Counselling & CAP Planner'}
              {activeModal === 'guide-cet' && 'High-Weightage Chapters for MHT-CET 2027 (PCM)'}
              {activeModal === 'guide-boards' && 'Balancing HSC 12th Boards & MHT-CET Daily'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface-card border border-outline text-on-surface hover:border-teal hover:text-teal transition-colors shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 flex flex-col gap-6">
          {activeModal === 'cet-strategy' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="font-body text-body-md text-on-surface-variant max-w-xl">
                  MHT-CET tests 80% Class 12 and 20% Class 11 syllabus with zero negative marking. Switch streams below to review priority chapters and your 180-minute split.
                </p>
                <div className="inline-flex items-center p-1 rounded-md bg-surface-low border border-outline shrink-0">
                  <button
                    type="button"
                    onClick={() => setCetStream('PCM')}
                    className={`px-4 py-1.5 rounded-sm font-label text-label-sm transition-colors whitespace-nowrap ${
                      cetStream === 'PCM'
                        ? 'bg-teal text-on-teal'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    PCM (Engg)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCetStream('PCB')}
                    className={`px-4 py-1.5 rounded-sm font-label text-label-sm transition-colors whitespace-nowrap ${
                      cetStream === 'PCB'
                        ? 'bg-teal text-on-teal'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    PCB (Pharm)
                  </button>
                </div>
              </div>

              {/* 90-Minute Paper Attempting Order */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-lg bg-surface-card border border-outline p-4 flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-teal uppercase">Slot 1 · First 90 Mins</span>
                  <h3 className="font-headline text-title-md text-on-surface">
                    Physics + Chemistry (100 Qs · 100 Marks)
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Attempt Chemistry in 35 mins (inorganic &amp; organic first), then allocate 55 mins to Physics numericals and circuit questions.
                  </p>
                </div>
                <div className="rounded-lg bg-surface-card border border-outline p-4 flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-orange uppercase">Slot 2 · Next 90 Mins</span>
                  <h3 className="font-headline text-title-md text-on-surface">
                    {cetStream === 'PCM'
                      ? 'Mathematics (50 Qs · 100 Marks)'
                      : 'Biology (100 Qs · 100 Marks)'}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {cetStream === 'PCM'
                      ? '2 marks per MCQ. Solve Vectors, Logic, Matrices, and LPP in the first 30 mins before tackling Integration.'
                      : '1 mark per MCQ with high speed needed (~50 sec/question). Prioritize Genetics, Human Physiology, and Biotechnology.'}
                  </p>
                </div>
              </div>

              {/* Priority Chapters Table */}
              <div className="rounded-lg bg-surface-low border border-outline overflow-hidden">
                <div className="px-4 py-3 border-b border-outline flex items-center justify-between">
                  <h3 className="font-headline text-title-md text-on-surface">
                    {cetStream} Priority Chapter Order
                  </h3>
                  <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                    {chapters.length} Chapters
                  </span>
                </div>
                <div className="divide-y divide-outline">
                  {chapters.map((row) => (
                    <div
                      key={row.chapter}
                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="font-body text-body-md text-on-surface font-medium">
                          {row.chapter}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          {row.subject} · {row.std}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 shrink-0">
                        <span className="font-mono text-body-sm text-teal tabular-nums">
                          {row.questions}
                        </span>
                        <span
                          className={`font-label text-label-sm ${
                            row.priority === 'Must-Do'
                              ? 'text-orange'
                              : row.priority === 'High Yield'
                              ? 'text-teal'
                              : 'text-on-surface-variant'
                          }`}
                        >
                          {row.priority}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline">
                <span className="font-body text-body-sm text-on-surface-variant">
                  Need a custom {cetStream} study timetable for your college hours?
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onPrefillContact(
                      `Stream: ${cetStream} — Looking for the MHT-CET 2027 chapter priority & mock test analysis plan.`
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-md bg-orange text-on-orange px-5 py-2.5 font-label text-label-lg hover:bg-orange-hover transition-colors whitespace-nowrap"
                >
                  Request Custom {cetStream} Plan
                </button>
              </div>
            </>
          )}

          {activeModal === 'boards-strategy' && (
            <>
              <div className="rounded-lg bg-surface-card border border-outline p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-teal uppercase">
                    HSC Eligibility + Score Builder
                  </span>
                  <p className="font-body text-body-md text-on-surface">
                    Progress tracked locally ({completedBoards.length} of {BOARDS_CHECKLIST.length} milestones ready)
                  </p>
                </div>
                <span className="font-mono text-title-lg text-teal tabular-nums">
                  {Math.round((completedBoards.length / BOARDS_CHECKLIST.length) * 100)}%
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {BOARDS_CHECKLIST.map((item) => {
                  const checked = completedBoards.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleBoardsItem(item.id)}
                      className={`text-left rounded-lg border p-4 flex items-start gap-3 transition-colors ${
                        checked
                          ? 'bg-surface-card border-teal/70'
                          : 'bg-surface-low border-outline hover:border-teal/40'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[22px] mt-0.5 shrink-0 ${
                          checked ? 'text-teal' : 'text-on-surface-variant'
                        }`}
                        aria-hidden="true"
                      >
                        {checked ? 'check_box' : 'check_box_outline_blank'}
                      </span>
                      <div className="flex-1 flex flex-col gap-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-headline text-title-md text-on-surface">
                            {item.title}
                          </span>
                          <span className="font-mono text-body-sm text-orange tabular-nums">
                            {item.subject} · {item.marksImpact}
                          </span>
                        </div>
                        <p className="font-body text-body-sm text-on-surface-variant">{item.detail}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-lg bg-surface-card border border-outline p-4 flex flex-col gap-2">
                <h3 className="font-headline text-title-md text-on-surface">
                  HSC Paper Presentation Non-Negotiables
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Write given data, formula, substitution, and boxed final answer with SI units for every 2-mark and 3-mark numerical. Underline key textbook definitions and reserve the last 10 minutes to verify MCQ option letters (a/b/c/d) with full answers.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline">
                <span className="font-body text-body-sm text-on-surface-variant">
                  Want the full 22-derivation HSC Physics &amp; Maths checklist?
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onPrefillContact(
                      'Requesting the 12th HSC Boards derivation checklist and practical exam guide.'
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-md bg-orange text-on-orange px-5 py-2.5 font-label text-label-lg hover:bg-orange-hover transition-colors whitespace-nowrap"
                >
                  Request Boards Checklist
                </button>
              </div>
            </>
          )}

          {activeModal === 'study-vault' && (
            <>
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {['All', 'Physics', 'Chemistry', 'Mathematics', 'Biology'].map((subj) => (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => setVaultSubject(subj)}
                      className={`px-3.5 py-1.5 rounded-md font-label text-label-sm border transition-colors whitespace-nowrap ${
                        vaultSubject === subj
                          ? 'bg-teal text-on-teal border-teal'
                          : 'bg-surface-low text-on-surface-variant border-outline hover:text-on-surface'
                      }`}
                    >
                      {subj}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {['All', 'Formula Sheet', 'Shift PYQs', 'Revision Notes'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setVaultCategory(cat)}
                      className={`px-3 py-1 rounded-sm font-label text-label-sm transition-colors whitespace-nowrap ${
                        vaultCategory === cat
                          ? 'bg-surface-elevated text-orange border border-orange/60'
                          : 'bg-surface-card text-on-surface-variant border border-outline hover:text-on-surface'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {filteredVault.map((item) => {
                  const isExpanded = expandedVaultId === item.id;
                  const isSaved = bookmarkedVault.includes(item.id);
                  return (
                    <article
                      key={item.id}
                      className="rounded-lg bg-surface-card border border-outline p-4 flex flex-col gap-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-col gap-1">
                          <div className="flex flex-wrap items-center gap-2 text-label-sm">
                            <span className="text-teal font-label">{item.subject}</span>
                            <span className="text-on-surface-variant" aria-hidden="true">·</span>
                            <span className="text-orange font-label">{item.category}</span>
                            <span className="text-on-surface-variant" aria-hidden="true">·</span>
                            <span className="text-on-surface-variant font-body">{item.std}</span>
                          </div>
                          <h3 className="font-headline text-title-md text-on-surface">{item.title}</h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleBookmark(item.id)}
                          aria-label={isSaved ? 'Remove bookmark' : 'Bookmark material'}
                          className={`inline-flex items-center justify-center w-9 h-9 rounded-md border transition-colors shrink-0 ${
                            isSaved
                              ? 'bg-teal-dark border-teal text-teal'
                              : 'bg-surface-low border-outline text-on-surface-variant hover:text-teal'
                          }`}
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            {isSaved ? 'bookmark_added' : 'bookmark_border'}
                          </span>
                        </button>
                      </div>

                      <p className="font-body text-body-sm text-on-surface-variant">{item.summary}</p>

                      {isExpanded && (
                        <div className="rounded-md bg-surface-low border border-outline p-3 flex flex-col gap-1.5">
                          <span className="font-label text-label-sm text-teal uppercase">
                            Key Takeaways &amp; Formulas
                          </span>
                          <ul className="flex flex-col gap-1">
                            {item.highlights.map((line) => (
                              <li
                                key={line}
                                className="font-mono text-body-sm text-on-surface break-words"
                              >
                                {line}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-1">
                        <button
                          type="button"
                          onClick={() => setExpandedVaultId(isExpanded ? null : item.id)}
                          className="inline-flex items-center gap-1.5 font-label text-label-sm text-teal hover:text-orange transition-colors"
                        >
                          <span>{isExpanded ? 'Hide Preview' : 'Preview Formula Sheet'}</span>
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            {isExpanded ? 'expand_less' : 'expand_more'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            onPrefillContact(`Requesting full PDF pack for: ${item.title} (${item.subject}).`)
                          }
                          className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant hover:text-teal transition-colors"
                        >
                          <span>Request PDF</span>
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            arrow_forward
                          </span>
                        </button>
                      </div>
                    </article>
                  );
                })}
                {filteredVault.length === 0 && (
                  <p className="font-body text-body-md text-on-surface-variant py-6 text-center">
                    No materials match that filter. Reset to All subjects to view every sheet.
                  </p>
                )}
              </div>
            </>
          )}

          {activeModal === 'counselling' && (
            <>
              <p className="font-body text-body-md text-on-surface-variant">
                Prepare early for Maharashtra State CET Cell CAP Rounds 1, 2 &amp; 3. Review target institute percentile bands and keep your mandatory verification documents ready.
              </p>

              {/* Target Institutes Table */}
              <div className="rounded-lg bg-surface-low border border-outline overflow-hidden">
                <div className="px-4 py-3 border-b border-outline flex items-center justify-between">
                  <h3 className="font-headline text-title-md text-on-surface">
                    Top Target Institutes &amp; DTE Codes
                  </h3>
                  <span className="font-label text-label-sm text-teal">Open / General Band</span>
                </div>
                <div className="divide-y divide-outline">
                  {TARGET_INSTITUTES.map((inst) => (
                    <div
                      key={inst.code}
                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="font-body text-body-md text-on-surface font-semibold">
                          {inst.name}{' '}
                          <span className="font-mono text-body-sm text-on-surface-variant">
                            (DTE {inst.code})
                          </span>
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          {inst.city} · {inst.topBranches}
                        </span>
                      </div>
                      <span className="font-mono text-body-sm text-teal tabular-nums shrink-0">
                        {inst.cetPercentile}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CAP Document Checklist */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-headline text-title-md text-on-surface">
                    CAP Scrutiny Document Checklist
                  </h3>
                  <span className="font-mono text-body-sm text-orange tabular-nums">
                    {checkedDocs.length}/{CAP_DOCUMENTS.length} Ready
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CAP_DOCUMENTS.map((doc) => {
                    const ready = checkedDocs.includes(doc.id);
                    return (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => toggleCapDoc(doc.id)}
                        className={`text-left rounded-lg border p-3.5 flex items-start gap-2.5 transition-colors ${
                          ready
                            ? 'bg-surface-card border-teal/70'
                            : 'bg-surface-low border-outline hover:border-teal/40'
                        }`}
                      >
                        <span
                          className={`material-symbols-outlined text-[20px] mt-0.5 shrink-0 ${
                            ready ? 'text-teal' : 'text-on-surface-variant'
                          }`}
                          aria-hidden="true"
                        >
                          {ready ? 'check_circle' : 'radio_button_unchecked'}
                        </span>
                        <div className="flex flex-col gap-0.5">
                          <span className="font-label text-label-lg text-on-surface">{doc.doc}</span>
                          <span className="font-body text-body-sm text-on-surface-variant">{doc.note}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline">
                <span className="font-body text-body-sm text-on-surface-variant">
                  Includes custom option-form ordering, TFWS/EWS checks, and Spot round alerts.
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onPrefillContact(
                      'Enrolling for the Admission Counselling Program (CAP Rounds 1–3, TFWS/EWS guidance & preference list).'
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-md bg-orange text-on-orange px-5 py-2.5 font-label text-label-lg hover:bg-orange-hover transition-colors whitespace-nowrap"
                >
                  Enroll in Counselling
                </button>
              </div>
            </>
          )}

          {activeModal === 'guide-cet' && (
            <>
              <p className="font-body text-body-lg text-on-surface">
                Scoring 99+ percentile in MHT-CET 2027 depends less on solving obscure JEE problems and more on speed, accuracy, and covering high-weightage Class 12 HSC chapters first.
              </p>

              <div className="rounded-lg bg-surface-card border border-outline p-4 flex flex-col gap-2">
                <h3 className="font-headline text-title-md text-teal">
                  Phase 1: Anchor Chapters That Cover ~45% of Paper Marks
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Start with Vectors &amp; 3D Geometry, Definite Integration, Differential Equations, Thermodynamics, Electrostatics, and Aldehydes/Ketones. Every single State Board solved example translates directly into 1-minute CET stems.
                </p>
              </div>

              <div className="rounded-lg bg-surface-low border border-outline overflow-hidden">
                <div className="px-4 py-3 border-b border-outline">
                  <h3 className="font-headline text-title-md text-on-surface">
                    Top PCM Weightage Snapshot
                  </h3>
                </div>
                <div className="divide-y divide-outline">
                  {PCM_CHAPTERS.slice(0, 6).map((item) => (
                    <div key={item.chapter} className="px-4 py-3 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-body text-body-md text-on-surface">{item.chapter}</p>
                        <p className="font-body text-body-sm text-on-surface-variant">{item.subject}</p>
                      </div>
                      <span className="font-mono text-body-sm text-teal tabular-nums">{item.questions}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline">
                <span className="font-body text-body-sm text-on-surface-variant">
                  Want the downloadable PCM weightage sheet?
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onPrefillContact('Please share the complete MHT-CET 2027 PCM High-Weightage PDF.')
                  }
                  className="inline-flex items-center gap-2 rounded-md bg-orange text-on-orange px-5 py-2.5 font-label text-label-lg hover:bg-orange-hover transition-colors whitespace-nowrap"
                >
                  Request PCM Weightage PDF
                </button>
              </div>
            </>
          )}

          {activeModal === 'guide-boards' && (
            <>
              <p className="font-body text-body-lg text-on-surface">
                Students often treat HSC 12th Boards and MHT-CET as two separate syllabi. Because 80% of MHT-CET comes directly from Class 12 Maharashtra State Board textbooks, pairing both saves over 2 hours every day.
              </p>

              <div className="rounded-lg bg-surface-low border border-outline overflow-hidden">
                <div className="px-4 py-3 border-b border-outline">
                  <h3 className="font-headline text-title-md text-on-surface">
                    Sample After-College Daily Split (4.5 Hours)
                  </h3>
                </div>
                <div className="divide-y divide-outline">
                  <div className="px-4 py-3 flex items-center justify-between gap-4">
                    <span className="font-mono text-body-sm text-teal tabular-nums shrink-0">05:30 – 07:00 PM</span>
                    <span className="font-body text-body-md text-on-surface flex-1">
                      Read 1 HSC Textbook section + write 2 Board derivations neatly
                    </span>
                  </div>
                  <div className="px-4 py-3 flex items-center justify-between gap-4">
                    <span className="font-mono text-body-sm text-teal tabular-nums shrink-0">07:15 – 08:30 PM</span>
                    <span className="font-body text-body-md text-on-surface flex-1">
                      Solve 35–40 MHT-CET MCQs from the exact same chapter (timed)
                    </span>
                  </div>
                  <div className="px-4 py-3 flex items-center justify-between gap-4">
                    <span className="font-mono text-body-sm text-orange tabular-nums shrink-0">09:30 – 10:45 PM</span>
                    <span className="font-body text-body-md text-on-surface flex-1">
                      Maths / Biology practice + log error-book formulas before sleep
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline">
                <span className="font-body text-body-sm text-on-surface-variant">
                  Need help adjusting this schedule for morning or afternoon college?
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onPrefillContact('Need a custom daily timetable balancing 12th HSC Boards and MHT-CET 2027.')
                  }
                  className="inline-flex items-center gap-2 rounded-md bg-orange text-on-orange px-5 py-2.5 font-label text-label-lg hover:bg-orange-hover transition-colors whitespace-nowrap"
                >
                  Request Custom Timetable
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
