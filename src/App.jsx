import React, { useState, useRef, useCallback } from 'react';
import { toPng, toBlob } from 'html-to-image';
import QuackCard from './components/QuackCard';
import Controls from './components/Controls';
import './App.css';

function App() {
  const [amountStr, setAmountStr] = useState("5.55");
  const [date, setDate] = useState(new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' }));
  const [duckType, setDuckType] = useState('duck0');
  const [username, setUsername] = useState('@User');
  const [fontStyle, setFontStyle] = useState('Outfit');

  const cardRef = useRef(null);

  const handleDownload = useCallback(() => {
    if (cardRef.current === null) return;
    toPng(cardRef.current, {
      cacheBust: true,
      pixelRatio: 3,
      backgroundColor: '#050505' // Ensure non-transparent background
    })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = `quack-card.png`;
        link.href = dataUrl;
        link.click();
      });
  }, [cardRef]);

  const handleCopy = useCallback(() => {
    if (cardRef.current === null) return;
    toBlob(cardRef.current, {
      cacheBust: true,
      pixelRatio: 3,
      backgroundColor: '#050505'
    })
      .then((blob) => {
        if (!blob) return;
        navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob })
        ]).then(() => {
          alert("Copied to clipboard! 🦆");
        }).catch(err => {
          console.error("Could not copy to clipboard: ", err);
          alert("Failed to copy.");
        });
      });
  }, [cardRef]);

  const amountNum = parseFloat(amountStr);

  return (
    <div className="app-container">
      <h1 className="main-title">Wallchain Quack Sharer</h1>

      <div className="content-layout" style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start' }}>
        <div className="card-wrapper">
          <QuackCard
            ref={cardRef}
            amount={isNaN(amountNum) ? 0 : amountNum}
            date={date}
            duckType={duckType}
            username={username}
            fontStyle={fontStyle}
          />
        </div>

        <Controls
          amount={amountStr} setAmount={setAmountStr}
          date={date} setDate={setDate}
          duckType={duckType} setDuckType={setDuckType}
          username={username} setUsername={setUsername}
          fontStyle={fontStyle} setFontStyle={setFontStyle}
          onDownload={handleDownload}
          onCopy={handleCopy}
        />
      </div>
    </div>
  )
}

export default App;
