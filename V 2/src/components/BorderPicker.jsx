const BORDERS = [
    { id: 'none', label: 'None', className: 'bt-none' },
    { id: 'solid', label: 'Solid', className: 'bt-solid' },
    { id: 'dashed', label: 'Dashed', className: 'bt-dashed' },
    { id: 'wiggly', label: 'Wiggly', className: 'bt-wiggly' },
]

export default function BorderPicker({ selected, onSelect }) {
    return (
        <div className="section">
            <div className="panel-title">🖊️ Border Style</div>
            <div className="picker-grid">
                {BORDERS.map((border) => (
                    <div key={border.id} style={{ textAlign: 'center' }}>
                        <div
                            className={`tile${selected === border.id ? ' active' : ''}`}
                            onClick={() => onSelect(border.id)}
                            id={`border-${border.id}`}
                        >
                            <div className={`border-tile-inner ${border.className}`} />
                        </div>
                        <div className="tile-label">{border.label}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}
