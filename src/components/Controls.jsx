import React, { useState } from 'react';
import { Download, Upload, Copy } from 'lucide-react';
import Tesseract from 'tesseract.js';
import './Controls.css';

const Controls = ({
    amount, setAmount,
    date, setDate,
    duckType, setDuckType,
    username, setUsername,
    fontStyle, setFontStyle,
    onDownload,
    onCopy
}) => {
    const [processing, setProcessing] = useState(false);

    const processFile = async (file) => {
        if (!file) return;
        setProcessing(true);
        try {
            const { data: { text } } = await Tesseract.recognize(
                file,
                'eng',
                { logger: m => console.log(m) }
            );

            console.log("Recognized Text:", text);

            const numberPattern = /(\d+\.\d{2})/;
            const amountMatch = text.match(numberPattern);

            const datePattern = /((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+\d{1,2}(?:,?\s+\d{4})?)|(\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?(?:\s+\d{4})?)|(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4})/i;
            const dateMatch = text.match(datePattern);

            let scanResult = "";

            if (amountMatch) {
                setAmount(amountMatch[0]);
                scanResult += `Found amount: ${amountMatch[0]}`;
            } else {
                scanResult += "No amount found.";
            }

            if (dateMatch) {
                const foundDate = dateMatch[0];
                try {
                    const parsedDate = new Date(foundDate);
                    if (!isNaN(parsedDate) && parsedDate.getFullYear() > 2000) {
                        const formatted = parsedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
                        setDate(formatted);
                        scanResult += `\nFound date: ${formatted}`;
                    } else if (!isNaN(parsedDate)) {
                        const formatted = parsedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
                        setDate(formatted);
                        scanResult += `\nFound date: ${formatted}`;
                    } else {
                        const cleanDate = foundDate.replace(/\n/g, ' ').trim();
                        setDate(cleanDate);
                        scanResult += `\nFound date: ${cleanDate}`;
                    }
                } catch (e) {
                    setDate(foundDate);
                    scanResult += `\nFound date: ${foundDate}`;
                }
            }

            alert(`Scanned!\n${scanResult}`);
        } catch (error) {
            console.error("OCR Error:", error);
            alert("Failed to scan image. Please try again.");
        } finally {
            setProcessing(false);
        }
    };

    const handleImageUpload = (event) => {
        processFile(event.target.files[0]);
    };

    React.useEffect(() => {
        const handlePaste = (e) => {
            const items = e.clipboardData?.items;
            if (items) {
                for (let i = 0; i < items.length; i++) {
                    if (items[i].type.startsWith('image')) {
                        processFile(items[i].getAsFile());
                        e.preventDefault();
                        break;
                    }
                }
            }
        };
        window.addEventListener('paste', handlePaste);
        return () => window.removeEventListener('paste', handlePaste);
    }, [setAmount, setDate]);

    return (
        <div className="controls-container">
            <div className="input-group upload-section">
                <label className="input-label" style={{ color: '#FFD700' }}>
                    {processing ? 'Scanning Image...' : 'Upload or Paste Screenshot'}
                </label>
                <div className="upload-btn-wrapper">
                    <button className="action-btn secondary-btn" style={{ width: '100%', border: '1px dashed #555' }}>
                        <Upload size={18} />
                        <span>{processing ? 'Processing...' : 'Select / Paste Image'}</span>
                    </button>
                    <input
                        type="file"
                        onChange={handleImageUpload}
                        accept="image/*"
                        disabled={processing}
                        style={{
                            position: 'absolute', top: 0, left: 0, opacity: 0,
                            width: '100%', height: '100%', cursor: 'pointer'
                        }}
                    />
                </div>
            </div>

            <div className="row-group" style={{ display: 'flex', gap: '1rem' }}>
                <div className="input-group" style={{ flex: 1 }}>
                    <label className="input-label">Select Duck</label>
                    <select value={duckType} onChange={(e) => setDuckType(e.target.value)} className="input-field">
                        <option value="duck0">Duck 1</option>
                        <option value="duck1">Duck 2</option>
                        <option value="duck2">Duck 3</option>
                        <option value="duck3">Duck 4</option>
                        <option value="duck4">Duck 5</option>
                        <option value="duck5">Duck 6</option>
                        <option value="duck6">Duck 7</option>
                        <option value="duck7">Duck 8</option>
                        <option value="duck8">Duck 9</option>
                        <option value="duck9">Duck 10</option>
                        <option value="duck10">Duck 11</option>
                        <option value="duck11">Duck 12</option>
                        <option value="duck12">Duck 13</option>
                        <option value="duck13">Duck 14</option>
                    </select>
                </div>

                <div className="input-group" style={{ flex: 1 }}>
                    <label className="input-label">Font Style</label>
                    <select value={fontStyle} onChange={(e) => setFontStyle(e.target.value)} className="input-field">
                        <option value="Outfit">Modern</option>
                        <option value="Bangers">Comic</option>
                        <option value="Pixel">Pixel</option>
                        <option value="Marker">Marker</option>
                        <option value="Orbitron">Sci-Fi</option>
                        <option value="Fredoka">Rounded</option>
                        <option value="Righteous">Futuristic</option>
                        <option value="Lobster">Elegant</option>
                        <option value="Anton">Impact</option>
                        <option value="Shadows">Handwritten</option>
                    </select>
                </div>
            </div>

            <div className="input-group">
                <label className="input-label">X Username</label>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="input-field"
                    placeholder="@username"
                />
            </div>

            <div className="button-group" style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <button className="action-btn" onClick={onDownload} style={{ flex: 1 }}>
                    <Download size={18} />
                    <span>Save PNG</span>
                </button>
                <button className="action-btn" onClick={onCopy} style={{ flex: 1 }}>
                    <Copy size={18} />
                    <span>Copy</span>
                </button>
            </div>
        </div>
    );
};

export default Controls;
