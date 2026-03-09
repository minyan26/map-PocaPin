import { useRef } from 'react'

export default function PhotoUpload({ photo, onUpload }) {
    const fileRef = useRef(null)

    const handleFile = (file) => {
        if (!file || !file.type.startsWith('image/')) return
        const reader = new FileReader()
        reader.onload = (e) => onUpload(e.target.result)
        reader.readAsDataURL(file)
    }

    const handleDrop = (e) => {
        e.preventDefault()
        e.stopPropagation()
        const file = e.dataTransfer.files[0]
        handleFile(file)
    }

    const handleDragOver = (e) => {
        e.preventDefault()
        e.stopPropagation()
    }

    return (
        <div className="section">
            <div className="panel-title">📸 Photo Upload</div>
            <div
                className={`photo-upload${photo ? ' has-photo' : ''}`}
                onClick={() => fileRef.current?.click()}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                id="photo-upload-dropzone"
            >
                {photo ? (
                    <img src={photo} alt="Uploaded preview" className="photo-upload-preview" />
                ) : (
                    <>
                        <div className="photo-upload-icon">🖼️</div>
                        <div className="photo-upload-text">Drop your photo here</div>
                        <div className="photo-upload-hint">or click to browse • JPG, PNG, WEBP</div>
                    </>
                )}
                <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(e) => handleFile(e.target.files[0])}
                />
            </div>
        </div>
    )
}
