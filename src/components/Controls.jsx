import React, { useState } from 'react';
import { Download, Twitter, Upload } from 'lucide-react';
import Tesseract from 'tesseract.js';
import './Controls.css';

const Controls = ({
    amount, setAmount,
    date, setDate,
    duckType, setDuckType,
    username, setUsername,
    fontStyle, setFontStyle,
    onDownload
}) => {
    const [processing, setProcessing] = useState(false);

    const handleTweet = () => {
        const text = `I just earned ${amount} Quacks today! 🦆✨ #Wallchain #Quacks`;
        const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    };

    const handleImageUpload = async (event) => {
        const file = event.target.files[0];
        if (file) {
            setProcessing(true);
            try {
                const { data: { text } } = await Tesseract.recognize(
                    file,
                    'eng',
                    { logger: m => console.log(m) }
                );

                console.log("Recognized Text:", text);

                // Simple regex to find a decimal number (e.g., 5.55 or 10.00)
                const numberPattern = /(\d+\.\d{2})/;
                const amountMatch = text.match(numberPattern);

                // Date patterns:
                // 1. Month DD, YYYY (e.g., October 12, 2024 or Oct 12 2024)
                // 2. Month DD (without year)
                // 3. DD Month (e.g. 12 Oct)
                // 4. MM/DD/YYYY or DD/MM/YYYY or YYYY-MM-DD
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
                        // Attempt to parse
                        const parsedDate = new Date(foundDate);

                        // If invalid or it's just a number that got confused (unlikely with this regex), fallback
                        if (!isNaN(parsedDate) && parsedDate.getFullYear() > 2000) {
                            // If year is missing in input (e.g. "Oct 12"), Date() usually adds current year.
                            // We format it nicely.
                            const formatted = parsedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
                            setDate(formatted);
                            scanResult += `\nFound date: ${formatted}`;
                        } else if (!isNaN(parsedDate)) {
                            // Handle cases where year comes out just as current year
                            const formatted = parsedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
                            setDate(formatted);
                            scanResult += `\nFound date: ${formatted}`;
                        } else {
                            // If parsing failed but regex matched, just use the raw string
                            // Clean it up a bit (remove newlines etc)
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
        }
    };

    return (
        <div className="controls-container">
            <div className="input-group upload-section">
                <label className="input-label" style={{ color: '#FFD700' }}>
                    {processing ? 'Scanning Image...' : 'Upload Wallchain Screenshot'}
                </label>
                <div className="upload-btn-wrapper">
                    <button className="action-btn secondary-btn" style={{ width: '100%', border: '1px dashed #555' }}>
                        <Upload size={18} />
                        <span>{processing ? 'Processing...' : 'Select Image'}</span>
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
            </div>

            <button className="action-btn share-x-btn" onClick={handleTweet}>
                <Twitter size={20} />
                <span>Draft Tweet</span>
            </button>
        </div>
    );
};

export default Controls;
