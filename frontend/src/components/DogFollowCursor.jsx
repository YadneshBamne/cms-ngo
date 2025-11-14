import { useEffect, useState } from 'react';

const DogFollowCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const dogX = window.innerWidth / 2;
      const dogY = window.innerHeight / 2;
      
      const angle = Math.atan2(e.clientY - dogY, e.clientX - dogX);
      const rotation = angle * (180 / Math.PI);
      
      setPosition({ x: e.clientX, y: e.clientY });
      setRotation(rotation);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50">
      <div 
        className="relative transition-transform duration-200 ease-out"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        {/* Dog Face */}
        <div className="text-9xl">
          🐕
        </div>
        
        {/* Dog Eyes that follow cursor */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 flex gap-8">
          <div className="relative w-8 h-8 bg-white rounded-full border-2 border-gray-800">
            <div 
              className="absolute w-4 h-4 bg-black rounded-full transition-all duration-100"
              style={{
                left: `${Math.max(0, Math.min(50, ((position.x - window.innerWidth / 2) / 20) + 25))}%`,
                top: `${Math.max(0, Math.min(50, ((position.y - window.innerHeight / 2) / 20) + 25))}%`,
                transform: 'translate(-50%, -50%)'
              }}
            />
          </div>
          <div className="relative w-8 h-8 bg-white rounded-full border-2 border-gray-800">
            <div 
              className="absolute w-4 h-4 bg-black rounded-full transition-all duration-100"
              style={{
                left: `${Math.max(0, Math.min(50, ((position.x - window.innerWidth / 2) / 20) + 25))}%`,
                top: `${Math.max(0, Math.min(50, ((position.y - window.innerHeight / 2) / 20) + 25))}%`,
                transform: 'translate(-50%, -50%)'
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DogFollowCursor;
