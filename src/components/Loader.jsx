import styled from 'styled-components';
import React from 'react';

const StyledWrapper = styled.div`
  .loader-wrapper {
    position: fixed;
    inset: 0;
    background: radial-gradient(circle at center, #0f172a 0%, #020617 100%);
    z-index: 9999;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    perspective: 1000px;
    overflow: hidden;
  }

  /* Pulsing background glow aura */
  .glow-aura {
    position: absolute;
    width: 300px;
    height: 300px;
    background: radial-gradient(circle, rgba(99, 102, 241, 0.18) 0%, transparent 70%);
    filter: blur(25px);
    z-index: 1;
    animation: breathing-glow 4s ease-in-out infinite;
    pointer-events: none;
  }

  /* Bobbing/Floating animation for the whole container */
  .coin-container {
    position: relative;
    width: 140px;
    height: 140px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 24px;
    z-index: 2;
    animation: float 4s ease-in-out infinite;
  }

  /* Rotating gradient sweep ring */
  .outer-ring {
    position: absolute;
    inset: -10px;
    border-radius: 50%;
    background: conic-gradient(from 0deg, transparent, #3b82f6, #818cf8, transparent);
    animation: rotate-ring 3s linear infinite;
    mask: radial-gradient(circle, transparent 65%, black 66%);
    -webkit-mask: radial-gradient(circle, transparent 65%, black 66%);
    opacity: 0.8;
  }

  /* 3D Glassmorphic Coin */
  .coin {
    position: relative;
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background: rgba(15, 23, 42, 0.6);
    backdrop-filter: blur(12px);
    border: 1.5px solid rgba(255, 255, 255, 0.15);
    box-shadow: 
      0 10px 30px -10px rgba(0, 0, 0, 0.7),
      0 0 40px rgba(99, 102, 241, 0.25),
      inset 0 1px 3px rgba(255, 255, 255, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    animation: coin-spin 3s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    transform-style: preserve-3d;
  }

  .loader-logo {
    width: 80px;
    height: 80px;
    object-fit: contain;
    filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.4));
    backface-visibility: visible;
  }

  .loader-text {
    font-size: 1.1rem;
    font-weight: 700;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    background: linear-gradient(135deg, #60a5fa 0%, #a5b4fc 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: pulse-glow 2s ease-in-out infinite;
    margin-top: 10px;
    z-index: 2;
  }

  /* Progress Bar underneath the text */
  .progress-track {
    width: 160px;
    height: 3px;
    background: rgba(255, 255, 255, 0.08);
    border-radius: 9999px;
    margin-top: 18px;
    overflow: hidden;
    position: relative;
    z-index: 2;
  }

  .progress-bar {
    width: 60px;
    height: 100%;
    background: linear-gradient(90deg, #3b82f6, #a5b4fc);
    border-radius: 9999px;
    position: absolute;
    animation: progress-slide 1.8s ease-in-out infinite;
  }

  @keyframes rotate-ring {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes coin-spin {
    0% {
      transform: rotateY(0deg);
    }
    50% {
      transform: rotateY(180deg);
    }
    100% {
      transform: rotateY(360deg);
    }
  }

  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-8px);
    }
  }

  @keyframes breathing-glow {
    0%, 100% {
      transform: scale(0.85);
      opacity: 0.5;
    }
    50% {
      transform: scale(1.15);
      opacity: 0.9;
    }
  }

  @keyframes progress-slide {
    0% {
      left: -60px;
    }
    100% {
      left: 160px;
    }
  }

  @keyframes pulse-glow {
    0%, 100% {
      opacity: 0.6;
      filter: drop-shadow(0 0 2px rgba(96, 165, 250, 0.2));
    }
    50% {
      opacity: 1;
      filter: drop-shadow(0 0 12px rgba(96, 165, 250, 0.5));
    }
  }
`;

const Loader = () => {
  return (
    <StyledWrapper>
      <div className="loader-wrapper">
        <div className="glow-aura" />
        <div className="coin-container">
          <div className="outer-ring" />
          <div className="coin">
            <img
              src="/images/UIT-Logo.svg"
              alt="UIT Logo"
              className="loader-logo"
            />
          </div>
        </div>
        <div className="loader-text">UIT Tholicode</div>
        <div className="progress-track">
          <div className="progress-bar" />
        </div>
      </div>
    </StyledWrapper>
  );
};

export default Loader;
