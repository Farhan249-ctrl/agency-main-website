import { useState, useEffect } from 'react';

const GravityGrid = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      // Calculate mouse position as percentage of viewport
      const x = (clientX / innerWidth) * 100;
      const y = (clientY / innerHeight) * 100;
      
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Calculate grid distortion based on mouse position
  const calculateTransform = () => {
    const centerX = 50;
    const centerY = 50;
    const deltaX = (mousePosition.x - centerX) / 10;
    const deltaY = (mousePosition.y - centerY) / 10;
    
    return `perspective(1000px) rotateX(${-deltaY}deg) rotateY(${deltaX}deg)`;
  };

  return (
    <div 
      className="gravity-grid gravity-grid-container"
      style={{ transform: calculateTransform() }}
    />
  );
};

export default GravityGrid;
