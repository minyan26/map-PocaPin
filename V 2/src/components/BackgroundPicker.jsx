const BACKGROUNDS = [
    { id: 'none', label: 'Clean', className: 'bgt-none' },
    { id: 'checker-green', label: 'Swag', className: 'bgt-checker-green' },
    { id: 'checker-pink', label: 'Cool', className: 'bgt-checker-pink' },
    { id: 'gradient', label: 'Holo', className: 'bgt-gradient' },
]

export default function BackgroundPicker({ selected, onSelect }) {
    return (
        <div className="section">
            <div className="panel-title">🎨 Background</div>
            <div className="picker-grid">
                {BACKGROUNDS.map((bg) => (
                    <div key={bg.id} style={{ textAlign: 'center' }}>
                        <div
                            className={`tile${selected === bg.id ? ' active' : ''}`}
                            onClick={() => onSelect(bg.id)}
                            id={`bg-${bg.id}`}
                        >
                            <div className={`bg-tile-inner ${bg.className}`} />
                        </div>
                        <div className="tile-label">{bg.label}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}
