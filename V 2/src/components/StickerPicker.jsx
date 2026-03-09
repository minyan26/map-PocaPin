const STICKERS = [
    { id: 'bias', label: '♡ BIAS', className: 'sticker-bias' },
    { id: 'comeback', label: '🔥 COMEBACK', className: 'sticker-comeback' },
    { id: 'cupsleeve', label: '☕ CUPSLEEVE', className: 'sticker-cupsleeve' },
    { id: 'concert', label: '🎤 CONCERT MEMORY', className: 'sticker-concert' },
    { id: 'star', label: '⭐ STAR', className: 'sticker-star' },
    { id: 'sparkle', label: '✦ SPARKLE', className: 'sticker-sparkle' },
]

export default function StickerPicker({ selectedStickers, onToggle }) {
    return (
        <div className="section">
            <div className="panel-title">🎀 Stickers</div>
            <div className="sticker-scroll">
                {STICKERS.map((sticker) => (
                    <button
                        key={sticker.id}
                        className={`sticker-item ${sticker.className}${selectedStickers.has(sticker.id) ? ' selected' : ''}`}
                        onClick={() => onToggle(sticker.id)}
                        id={`sticker-${sticker.id}`}
                    >
                        {sticker.label}
                    </button>
                ))}
            </div>
        </div>
    )
}

export { STICKERS }
