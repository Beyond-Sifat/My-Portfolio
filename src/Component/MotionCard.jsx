import Tilt from 'react-parallax-tilt';

const MotionCard = ({ children, className = '' }) => {
    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
        e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
    };

    return (
        <Tilt
            tiltMaxAngleX={5}
            tiltMaxAngleY={5}
            perspective={1100}
            transitionSpeed={500}
            scale={1.015}
            glareEnable
            glareMaxOpacity={0.09}
            glareColor="#10b981"
            glarePosition="all"
            className="h-full"
        >
            <div
                data-cursor="card"
                onMouseMove={handleMouseMove}
                className={`spotlight-card h-full ${className}`}
            >
                {children}
            </div>
        </Tilt>
    );
};

export default MotionCard;
