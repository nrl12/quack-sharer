import React, { forwardRef } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Duck0, Duck1, Duck2, Duck3, Duck4, Duck5, Duck6, Duck7, Duck8, Duck9, Duck10, Duck11, Duck12, Duck13 } from './Ducks';
import './QuackCard.css';

const DuckVariants = {
    duck0: Duck0,
    duck1: Duck1,
    duck2: Duck2,
    duck3: Duck3,
    duck4: Duck4,
    duck5: Duck5,
    duck6: Duck6,
    duck7: Duck7,
    duck8: Duck8,
    duck9: Duck9,
    duck10: Duck10,
    duck11: Duck11,
    duck12: Duck12,
    duck13: Duck13,
};

const QuackCard = forwardRef(({ amount, date, duckType = 'duck0', username = '@User', fontStyle = "Outfit" }, ref) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(y, [0, 500], [5, -5]);
    const rotateY = useTransform(x, [0, 400], [-5, 5]);

    function handleMouse(event) {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set(event.clientX - rect.left);
        y.set(event.clientY - rect.top);
    }

    const formattedAmount = typeof amount === 'number' ? amount.toFixed(2) : amount;
    const SelectedDuck = DuckVariants[duckType] || Duck0;

    const fontMap = {
        'Outfit': "'Outfit', sans-serif",
        'Bangers': "'Bangers', system-ui",
        'Pixel': "'Press Start 2P', cursive",
        'Marker': "'Permanent Marker', cursive",
        'Orbitron': "'Orbitron', sans-serif",
        'Fredoka': "'Fredoka One', cursive",
        'Righteous': "'Righteous', cursive",
        'Lobster': "'Lobster', cursive",
        'Anton': "'Anton', sans-serif",
        'Shadows': "'Shadows Into Light', cursive"
    };

    const activeFont = fontMap[fontStyle] || fontMap['Outfit'];

    return (
        <div className="quack-card-container">
            <motion.div
                className="quack-card"
                ref={ref}
                onMouseMove={handleMouse}
                style={{ rotateX, rotateY, fontFamily: activeFont }}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
            >
                <div className="mascot-col">
                    <div className="mascot-container">
                        <div className="duck-glow"></div>
                        <div style={{ width: '100%', height: '100%' }}>
                            <SelectedDuck />
                        </div>
                    </div>
                    {username && <div className="username-tag">{username}</div>}
                </div>

                <div className="content-container">
                    <div className="score-section">
                        <motion.div
                            className="score-value"
                            key={amount}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: "spring", stiffness: 200 }}
                            style={{ fontFamily: activeFont }}
                        >
                            {formattedAmount}
                        </motion.div>
                        <div className="score-label" style={{ fontFamily: activeFont, opacity: 0.8 }}>Daily QUACKs</div>
                    </div>

                    <div className="footer-section">
                        <h3 className="congrats-text" style={{ fontFamily: activeFont }}>CONGRATULATIONS!</h3>
                        <p className="date-text" style={{ fontFamily: 'Outfit' }}>You earned {formattedAmount} Quacks on {date}</p>

                        <div className="brand-tag">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="brand-icon">
                                <path d="M12 2L2 7L12 12L22 7L12 2Z" />
                                <path d="M2 17L12 22L22 17" />
                                <path d="M2 12L12 17L22 12" />
                            </svg>
                            WALLCHAIN QUACKS
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
});

export default QuackCard;
