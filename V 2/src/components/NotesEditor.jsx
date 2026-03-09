const MAX_CHARS = 200

export default function NotesEditor({ notes, onChange }) {
    return (
        <div className="section">
            <div className="panel-title">✍️ Draw & Notes (Back of Card)</div>
            <textarea
                className="notes-textarea"
                placeholder="Write your memory, message, or signature here..."
                value={notes}
                onChange={(e) => {
                    if (e.target.value.length <= MAX_CHARS) {
                        onChange(e.target.value)
                    }
                }}
                maxLength={MAX_CHARS}
                id="notes-textarea"
            />
            <div className="notes-counter">{notes.length}/{MAX_CHARS}</div>
        </div>
    )
}
