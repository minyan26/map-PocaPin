import { forwardRef } from 'react'
import { STICKERS } from './StickerPicker'

const Photocard = forwardRef(function Photocard(
    { photo, notes, selectedStickers, borderType, bgType, isFlipped, onFlip },
    ref
) {
    const borderClass = `border-${borderType}`
    const bgClass = `bg-${bgType}`

    const activeStickers = STICKERS.filter((s) => selectedStickers.has(s.id))

    return (
        <div className="card-scene" onClick={onFlip} id="photocard">
            <div ref={ref} className={`card-container${isFlipped ? ' flipped' : ''}`}>
                {/* ── FRONT ── */}
                <div className={`card-face card-front ${borderClass}`}>
                    <div className={`card-bg ${bgClass}`} />
                    {photo ? (
                        <div
                            className={`card-photo${bgType === 'none' && borderType === 'none' ? ' full-bleed' : ''}`}
                            style={{ backgroundImage: `url(${photo})` }}
                        />
                    ) : (
                        <div className="card-photo-placeholder">
                            <span>Upload a photo</span>
                        </div>
                    )}
                </div>

                {/* ── BACK ── */}
                <div className="card-face card-back">
                    <div className="card-back-header">Memory Archive</div>
                    <div className="card-back-title">CUSTOM MEMORY 001</div>
                    <div className="card-back-signature">♡</div>
                    <div className="card-back-divider" />
                    <div className="card-back-notes">
                        {notes || (
                            <span style={{ opacity: 0.3, fontStyle: 'italic' }}>
                                Your notes will appear here...
                            </span>
                        )}
                    </div>
                    {activeStickers.length > 0 && (
                        <div className="card-back-stickers">
                            {activeStickers.map((s) => (
                                <span key={s.id} className={`sticker-badge ${s.className}`}>
                                    {s.label}
                                </span>
                            ))}
                        </div>
                    )}
                    <div className="card-back-footer">
                        Created with K-pop Photocard Generator
                    </div>
                </div>
            </div>
        </div>
    )
})

export default Photocard
