import { useEffect, useRef } from 'react';

const useTilt = (maxTilt = 15) => {
    const elementRef = useRef(null);

    useEffect(() => {
        const element = elementRef.current;
        if (!element) return;

        element.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1), box-shadow 0.5s ease';
        element.style.transformStyle = 'preserve-3d';

        const handleMouseMove = (e) => {
            const rect = element.getBoundingClientRect();
            
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const normalizedX = (x / rect.width) - 0.5;
            const normalizedY = (y / rect.height) - 0.5;
            
            const rotateX = (-normalizedY * maxTilt).toFixed(2);
            const rotateY = (normalizedX * maxTilt).toFixed(2);
            
            element.style.transition = 'transform 0.1s ease, box-shadow 0.3s ease';
            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            element.style.setProperty('--x', `${(x / rect.width * 100).toFixed(2)}%`);
            element.style.setProperty('--y', `${(y / rect.height * 100).toFixed(2)}%`);
        };

        const handleMouseEnter = () => {
            element.style.boxShadow = '0 20px 45px rgba(0, 240, 255, 0.18), 0 0 15px rgba(189, 0, 255, 0.15)';
        };

        const handleMouseLeave = () => {
            element.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1), box-shadow 0.6s ease';
            element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            element.style.boxShadow = '';
        };

        element.addEventListener('mousemove', handleMouseMove);
        element.addEventListener('mouseenter', handleMouseEnter);
        element.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            element.removeEventListener('mousemove', handleMouseMove);
            element.removeEventListener('mouseenter', handleMouseEnter);
            element.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [maxTilt]);

    return elementRef;
};

export default useTilt;
