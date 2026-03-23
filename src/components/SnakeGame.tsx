import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const GAME_SPEED = 65;

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const directionRef = useRef(direction);
  const gameAreaRef = useRef<HTMLDivElement>(null);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setFood(generateFood());
    if (gameAreaRef.current) {
      gameAreaRef.current.focus();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ') {
        if (gameOver) resetGame();
        else setIsPaused(p => !p);
        return;
      }

      if (isPaused || gameOver) return;

      const currentDir = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y !== 1) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y !== -1) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x !== 1) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x !== -1) directionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver, isPaused]);

  useEffect(() => {
    if (isPaused || gameOver) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        // Check collision with walls
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Check collision with self
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood());
        } else {
          newSnake.pop();
        }

        setDirection(directionRef.current);
        return newSnake;
      });
    };

    const gameLoop = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(gameLoop);
  }, [food, gameOver, isPaused, generateFood]);

  // Focus game area on mount
  useEffect(() => {
    if (gameAreaRef.current) {
      gameAreaRef.current.focus();
    }
  }, []);

  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="flex justify-between w-full max-w-md px-4">
        <div className="text-xl neon-text-cyan">DATA_HARVESTED: {score.toString().padStart(4, '0')}</div>
        <div className="text-xl neon-text-magenta">
          {gameOver ? 'SYS.FAIL' : isPaused ? 'SYS.PAUSED' : 'SYS.ONLINE'}
        </div>
      </div>

      <div 
        ref={gameAreaRef}
        tabIndex={0}
        className="relative bg-black/80 neon-border-cyan outline-none"
        style={{
          width: '400px',
          height: '400px',
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
        }}
      >
        {/* Grid Background */}
        <div className="absolute inset-0 pointer-events-none" 
             style={{
               backgroundImage: 'linear-gradient(var(--color-cyan) 1px, transparent 1px), linear-gradient(90deg, var(--color-cyan) 1px, transparent 1px)',
               backgroundSize: `${400/GRID_SIZE}px ${400/GRID_SIZE}px`,
               opacity: 0.1
             }} 
        />

        {/* Snake */}
        {snake.map((segment, i) => {
          const isHead = i === 0;
          const trailIntensity = Math.max(0.15, 1 - (i * 0.05));
          const glowRadius = isHead ? 15 : Math.max(5, 12 - i);
          
          return (
            <div
              key={i}
              className="snake-cell"
              style={{
                gridColumnStart: segment.x + 1,
                gridRowStart: segment.y + 1,
                opacity: trailIntensity,
                backgroundColor: isHead ? '#ffffff' : 'var(--color-cyan)',
                boxShadow: `0 0 ${glowRadius}px ${isHead ? '#ffffff' : 'var(--color-cyan)'}, inset 0 0 ${isHead ? 8 : 4}px var(--color-cyan)`,
                transform: isHead ? 'scale(1.1)' : `scale(${Math.max(0.6, 1 - i * 0.015)})`,
                borderRadius: isHead ? '2px' : '4px',
                zIndex: 100 - i,
              }}
            />
          );
        })}

        {/* Food */}
        <div
          className="food-cell"
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
          }}
        />

        {/* Game Over Overlay */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-10">
            <h2 className="text-4xl glitch-text mb-4" data-text="SYSTEM FAILURE">SYSTEM FAILURE</h2>
            <p className="text-3xl text-cyan-400 glitch-text mb-6" data-text={`FINAL SCORE: ${score}`}>FINAL SCORE: {score}</p>
            <button 
              onClick={resetGame}
              className="px-6 py-2 neon-border-magenta text-magenta hover:bg-magenta/20 transition-colors cursor-pointer uppercase tracking-widest"
            >
              Reboot Sequence
            </button>
          </div>
        )}
      </div>
      
      <div className="text-sm text-cyan/60 tracking-widest text-center mt-4">
        INPUT_OVERRIDE_REQUIRED: [W,A,S,D] // [ARROWS]<br/>
        SPACE_BAR: [HALT_PROCESS]
      </div>
    </div>
  );
}
