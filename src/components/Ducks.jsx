import React from 'react';

// Generic Image Duck Component
const ImageDuck = ({ src }) => (
    <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <img
            src={src}
            alt="Mascot Duck"
            style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                // Add a subtle drop shadow to make them pop
                filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.4))'
            }}
        />
    </div>
);

export const Duck0 = () => <ImageDuck src="/duck.png" />;
export const Duck1 = () => <ImageDuck src="/duck1.png" />;
export const Duck2 = () => <ImageDuck src="/duck2.png" />;
export const Duck3 = () => <ImageDuck src="/duck3.png" />;
export const Duck4 = () => <ImageDuck src="/duck4.png" />;
export const Duck5 = () => <ImageDuck src="/duck5.png" />;
export const Duck6 = () => <ImageDuck src="/duck6.png" />;
export const Duck7 = () => <ImageDuck src="/duck7.png" />;
export const Duck8 = () => <ImageDuck src="/duck8.png" />;
export const Duck9 = () => <ImageDuck src="/duck9.png" />;
export const Duck10 = () => <ImageDuck src="/duck10.png" />;
export const Duck11 = () => <ImageDuck src="/duck11.png" />;
export const Duck12 = () => <ImageDuck src="/duck12.png" />;
export const Duck13 = () => <ImageDuck src="/duck13.png" />;
