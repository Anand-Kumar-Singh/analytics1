import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { Link } from "react-router-dom";

// Emotion styled component example
const DemoContainer = styled.div`
  max-width: 800px;
  margin: 2rem auto;
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
`;

const Title = styled.h1`
  color: white;
  font-size: 2.5rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 2rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

const FeatureCard = styled.div<{ variant: 'primary' | 'secondary' | 'accent' }>`
  padding: 1.5rem;
  margin: 1rem 0;
  border-radius: 8px;
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  }

  ${props => {
    switch (props.variant) {
      case 'primary':
        return css`
          background: rgba(255, 255, 255, 0.95);
          border: 2px solid #3b82f6;
        `;
      case 'secondary':
        return css`
          background: rgba(255, 255, 255, 0.9);
          border: 2px solid #10b981;
        `;
      case 'accent':
        return css`
          background: rgba(255, 255, 255, 0.85);
          border: 2px solid #f59e0b;
        `;
      default:
        return css`
          background: rgba(255, 255, 255, 0.9);
          border: 2px solid #6b7280;
        `;
    }
  }}
`;

// CSS-in-JS with emotion css prop examples
const buttonStyles = css`
  background: linear-gradient(45deg, #f093fb 0%, #f5576c 100%);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.05);
    box-shadow: 0 8px 15px rgba(245, 87, 108, 0.4);
  }
  
  &:active {
    transform: scale(0.98);
  }
`;

const codeBlockStyles = css`
  background: #1f2937;
  color: #f3f4f6;
  padding: 1rem;
  border-radius: 6px;
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-size: 0.875rem;
  overflow-x: auto;
  margin: 1rem 0;
`;

export default function EmotionDemo() {
  const handleButtonClick = () => {
    alert('Emotion CSS is working! 🎉');
  };

  return (
    <div>
      <div css={css`
        padding: 1rem;
        text-align: center;
      `}>
        <Link
          to="/"
          css={css`
            color: #6b7280;
            text-decoration: none;
            font-weight: 500;

            &:hover {
              color: #374151;
              text-decoration: underline;
            }
          `}
        >
          ← Back to Dashboard
        </Link>
      </div>
      <DemoContainer>
      <Title>Emotion CSS Demo</Title>
      
      <FeatureCard variant="primary">
        <h3 css={css`
          color: #1f2937;
          font-size: 1.5rem;
          margin-bottom: 1rem;
          font-weight: 600;
        `}>
          🎨 Styled Components
        </h3>
        <p css={css`
          color: #4b5563;
          line-height: 1.6;
          margin-bottom: 1rem;
        `}>
          Create reusable styled components with full TypeScript support and theme integration.
        </p>
        <div css={codeBlockStyles}>
          {`const Button = styled.button\`
  background: linear-gradient(45deg, #f093fb, #f5576c);
  color: white;
  padding: 12px 24px;
  border-radius: 6px;
\`;`}
        </div>
      </FeatureCard>

      <FeatureCard variant="secondary">
        <h3 css={css`
          color: #1f2937;
          font-size: 1.5rem;
          margin-bottom: 1rem;
          font-weight: 600;
        `}>
          ✨ CSS Prop
        </h3>
        <p css={css`
          color: #4b5563;
          line-height: 1.6;
          margin-bottom: 1rem;
        `}>
          Use the css prop for component-specific styles with full CSS support.
        </p>
        <div css={codeBlockStyles}>
          {`<div css={css\`
  background: linear-gradient(135deg, #667eea, #764ba2);
  padding: 2rem;
  border-radius: 12px;
\`}>
  Content here
</div>`}
        </div>
      </FeatureCard>

      <FeatureCard variant="accent">
        <h3 css={css`
          color: #1f2937;
          font-size: 1.5rem;
          margin-bottom: 1rem;
          font-weight: 600;
        `}>
          🔥 Dynamic Styles
        </h3>
        <p css={css`
          color: #4b5563;
          line-height: 1.6;
          margin-bottom: 1rem;
        `}>
          Create dynamic styles based on props, state, or any JavaScript expression.
        </p>
        <div css={codeBlockStyles}>
          {`const Card = styled.div<{ isActive: boolean }>\`
  background: \${props => props.isActive ? '#3b82f6' : '#f3f4f6'};
  transform: \${props => props.isActive ? 'scale(1.05)' : 'scale(1)'};
\`;`}
        </div>
      </FeatureCard>

      <div css={css`
        text-align: center;
        margin-top: 2rem;
      `}>
        <button css={buttonStyles} onClick={handleButtonClick}>
          Test Emotion Interaction
        </button>
      </div>

      <div css={css`
        margin-top: 2rem;
        padding: 1rem;
        background: rgba(255, 255, 255, 0.1);
        border-radius: 8px;
        color: white;
        text-align: center;
      `}>
        <p css={css`
          margin: 0;
          font-style: italic;
        `}>
          🚀 Emotion CSS is now integrated into your project!
        </p>
      </div>
      </DemoContainer>
    </div>
  );
}
