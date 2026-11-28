import { ArrowRight, Check, FileText } from "lucide-react";

export function FocusBoardIllustration() {
  return (
    <div className="focus-board-art" aria-hidden="true">
      <div className="focus-board-window">
        <div className="focus-board-topbar">
          <span className="focus-board-dots">
            <i />
            <i />
            <i />
          </span>
          <span>Website redesign</span>
          <span className="focus-board-status">In focus</span>
        </div>

        <div className="focus-board-content">
          <div className="focus-board-brief">
            <span className="focus-board-icon warm">
              <FileText size={18} strokeWidth={2} />
            </span>
            <div>
              <span className="focus-board-label">Project brief</span>
              <strong>Make the next step clear.</strong>
            </div>
          </div>

          <div className="focus-board-priority">
            <span className="focus-board-label">Today&apos;s priority</span>
            <div className="focus-board-task">
              <span className="focus-board-check">
                <Check size={20} strokeWidth={2.5} />
              </span>
              <div>
                <strong>Review homepage direction</strong>
                <span>Ready for feedback</span>
              </div>
            </div>
            <div className="focus-board-progress">
              <span />
            </div>
          </div>

          <div className="focus-board-next">
            <div>
              <span className="focus-board-label">Up next</span>
              <strong>Prepare the handoff</strong>
            </div>
            <span className="focus-board-arrow">
              <ArrowRight size={19} strokeWidth={2.2} />
            </span>
          </div>
        </div>
      </div>
      <span className="focus-board-orbit orbit-warm" />
      <span className="focus-board-orbit orbit-lavender" />
      <span className="focus-board-orbit orbit-mint" />
    </div>
  );
}
