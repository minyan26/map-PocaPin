export default function ActionButtons({ onUndo, onClear, onSave, canUndo }) {
    return (
        <div className="action-bar">
            <button
                className="btn btn-outline"
                onClick={onUndo}
                disabled={!canUndo}
                style={{ opacity: canUndo ? 1 : 0.4 }}
                id="btn-undo"
            >
                ↩ Undo
            </button>
            <button className="btn btn-outline" onClick={onClear} id="btn-clear">
                ✕ Clear
            </button>
            <button className="btn btn-primary" onClick={onSave} id="btn-save">
                💾 Download Photocard
            </button>
        </div>
    )
}
