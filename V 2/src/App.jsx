import { useReducer, useRef, useCallback } from 'react'
import { toPng } from 'html-to-image'

import PhotoUpload from './components/PhotoUpload'
import NotesEditor from './components/NotesEditor'
import StickerPicker from './components/StickerPicker'
import BorderPicker from './components/BorderPicker'
import BackgroundPicker from './components/BackgroundPicker'
import Photocard from './components/Photocard'
import ActionButtons from './components/ActionButtons'

// ── State ──
const initialState = {
    photo: null,
    notes: '',
    selectedStickers: new Set(),
    borderType: 'solid',
    bgType: 'none',
    isFlipped: false,
}

const ACTION_TYPES = {
    SET_PHOTO: 'SET_PHOTO',
    SET_NOTES: 'SET_NOTES',
    TOGGLE_STICKER: 'TOGGLE_STICKER',
    SET_BORDER: 'SET_BORDER',
    SET_BG: 'SET_BG',
    TOGGLE_FLIP: 'TOGGLE_FLIP',
    CLEAR: 'CLEAR',
    RESTORE: 'RESTORE',
}

function reducer(state, action) {
    switch (action.type) {
        case ACTION_TYPES.SET_PHOTO:
            return { ...state, photo: action.payload }
        case ACTION_TYPES.SET_NOTES:
            return { ...state, notes: action.payload }
        case ACTION_TYPES.TOGGLE_STICKER: {
            const next = new Set(state.selectedStickers)
            if (next.has(action.payload)) next.delete(action.payload)
            else next.add(action.payload)
            return { ...state, selectedStickers: next }
        }
        case ACTION_TYPES.SET_BORDER:
            return { ...state, borderType: action.payload }
        case ACTION_TYPES.SET_BG:
            return { ...state, bgType: action.payload }
        case ACTION_TYPES.TOGGLE_FLIP:
            return { ...state, isFlipped: !state.isFlipped }
        case ACTION_TYPES.CLEAR:
            return { ...initialState, selectedStickers: new Set() }
        case ACTION_TYPES.RESTORE:
            return { ...action.payload, selectedStickers: new Set(action.payload.selectedStickers) }
        default:
            return state
    }
}

// Serialize state for history (Sets aren't directly storable)
function serializeState(state) {
    return { ...state, selectedStickers: Array.from(state.selectedStickers) }
}

export default function App() {
    const [state, dispatch] = useReducer(reducer, initialState)
    const historyRef = useRef([])
    const cardRef = useRef(null)

    // Push current state to history before each change
    const pushHistory = useCallback(() => {
        historyRef.current = [...historyRef.current, serializeState(state)]
        // Limit history size
        if (historyRef.current.length > 30) {
            historyRef.current = historyRef.current.slice(-30)
        }
    }, [state])

    const withHistory = useCallback(
        (action) => {
            pushHistory()
            dispatch(action)
        },
        [pushHistory]
    )

    // Handlers
    const handlePhoto = (dataUrl) =>
        withHistory({ type: ACTION_TYPES.SET_PHOTO, payload: dataUrl })

    const handleNotes = (text) =>
        // Don't push every keystroke to history — just update
        dispatch({ type: ACTION_TYPES.SET_NOTES, payload: text })

    const handleNotesBlur = () => {
        // Push to history when user stops editing notes
        // (we don't track this via withHistory to avoid spamming)
    }

    const handleStickerToggle = (id) =>
        withHistory({ type: ACTION_TYPES.TOGGLE_STICKER, payload: id })

    const handleBorder = (type) =>
        withHistory({ type: ACTION_TYPES.SET_BORDER, payload: type })

    const handleBg = (type) =>
        withHistory({ type: ACTION_TYPES.SET_BG, payload: type })

    const handleFlip = () =>
        dispatch({ type: ACTION_TYPES.TOGGLE_FLIP })

    const handleUndo = () => {
        if (historyRef.current.length === 0) return
        const prev = historyRef.current.pop()
        dispatch({ type: ACTION_TYPES.RESTORE, payload: prev })
    }

    const handleClear = () => {
        pushHistory()
        dispatch({ type: ACTION_TYPES.CLEAR })
    }

    const handleSave = async () => {
        if (!cardRef.current) return
        // Temporarily stop the flip animation for capture
        const wasFlipped = state.isFlipped
        try {
            const dataUrl = await toPng(cardRef.current, {
                cacheBust: true,
                pixelRatio: 2,
                backgroundColor: null,
            })
            const link = document.createElement('a')
            link.download = `kpop-photocard-${Date.now()}.png`
            link.href = dataUrl
            link.click()
        } catch (err) {
            console.error('Save failed:', err)
            alert('Failed to save photocard. Please try again.')
        }
    }

    return (
        <div className="app">
            {/* ── LEFT PANEL ── */}
            <div className="left-panel">
                <h1 className="page-heading">
                    Make your{' '}
                    <span className="accent-pink">K-pop</span>{' '}
                    Card{' '}
                    <span className="accent-lime" style={{ WebkitTextStroke: '1px #000' }}>your own!</span>
                </h1>
                <p className="page-subheading">
                    Upload a photo, add stickers, pick a vibe — then save your memory card ✨
                </p>

                <PhotoUpload photo={state.photo} onUpload={handlePhoto} />
                <NotesEditor notes={state.notes} onChange={handleNotes} />
                <StickerPicker
                    selectedStickers={state.selectedStickers}
                    onToggle={handleStickerToggle}
                />
                <BorderPicker selected={state.borderType} onSelect={handleBorder} />
                <BackgroundPicker selected={state.bgType} onSelect={handleBg} />
            </div>

            {/* ── RIGHT PANEL ── */}
            <div className="right-panel">
                <Photocard
                    ref={cardRef}
                    photo={state.photo}
                    notes={state.notes}
                    selectedStickers={state.selectedStickers}
                    borderType={state.borderType}
                    bgType={state.bgType}
                    isFlipped={state.isFlipped}
                    onFlip={handleFlip}
                />
                <div className="flip-hint">
                    {state.isFlipped ? '↩ Click card to see front' : '🔄 Click card to flip'}
                </div>
                <ActionButtons
                    onUndo={handleUndo}
                    onClear={handleClear}
                    onSave={handleSave}
                    canUndo={historyRef.current.length > 0}
                />
            </div>
        </div>
    )
}
