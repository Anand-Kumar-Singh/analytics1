# Emotion CSS Integration Guide

Emotion CSS has been successfully integrated into this project! This guide shows you how to use Emotion's powerful CSS-in-JS features.

## 🚀 What's Installed

- `@emotion/react` - Core Emotion library for React
- `@emotion/styled` - For creating styled components
- `@emotion/css` - For the css prop and css helper
- `@swc/plugin-emotion` - SWC plugin for Emotion support

## 📝 Configuration

### Vite Config
The project is configured with Emotion support in `vite.config.ts`:

```typescript
plugins: [
  react({
    jsxImportSource: "@emotion/react",
    plugins: [["@swc/plugin-emotion", {}]],
  }),
  // ...
],
```

### TypeScript Config
TypeScript is configured to use Emotion's JSX runtime in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "jsx": "react-jsx",
    "jsxImportSource": "@emotion/react"
  }
}
```

## 💅 Usage Examples

### 1. Styled Components

Create reusable styled components with TypeScript support:

```tsx
import styled from "@emotion/styled";

const Button = styled.button<{ variant: 'primary' | 'secondary' }>`
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  background: ${props => 
    props.variant === 'primary' ? '#3b82f6' : '#6b7280'
  };
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`;

// Usage
<Button variant="primary">Click me!</Button>
```

### 2. CSS Prop

Use the `css` prop for component-specific styles:

```tsx
import { css } from "@emotion/react";

function MyComponent() {
  return (
    <div css={css`
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 2rem;
      border-radius: 12px;
      color: white;
      
      &:hover {
        transform: scale(1.02);
      }
    `}>
      Styled with css prop!
    </div>
  );
}
```

### 3. Dynamic Styles

Create styles based on props, state, or any JavaScript expression:

```tsx
import { css } from "@emotion/react";

const dynamicStyles = (isActive: boolean) => css`
  background: ${isActive ? '#10b981' : '#f3f4f6'};
  color: ${isActive ? 'white' : '#374151'};
  transform: ${isActive ? 'scale(1.05)' : 'scale(1)'};
  transition: all 0.3s ease;
`;

function DynamicComponent({ isActive }: { isActive: boolean }) {
  return (
    <div css={dynamicStyles(isActive)}>
      Dynamic styling based on props!
    </div>
  );
}
```

### 4. Theming

Create a theme object and use it throughout your app:

```tsx
import { css, ThemeProvider } from "@emotion/react";

const theme = {
  colors: {
    primary: '#3b82f6',
    secondary: '#10b981',
    danger: '#ef4444',
  },
  spacing: {
    sm: '0.5rem',
    md: '1rem',
    lg: '2rem',
  },
};

function ThemedComponent() {
  return (
    <div css={(theme) => css`
      background: ${theme.colors.primary};
      padding: ${theme.spacing.lg};
      border-radius: 8px;
    `}>
      Themed component!
    </div>
  );
}

// Wrap your app with ThemeProvider
<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>
```

### 5. Media Queries

Responsive design with Emotion:

```tsx
import { css } from "@emotion/react";

const responsiveStyles = css`
  padding: 1rem;
  
  @media (min-width: 768px) {
    padding: 2rem;
    font-size: 1.125rem;
  }
  
  @media (min-width: 1024px) {
    padding: 3rem;
    font-size: 1.25rem;
  }
`;

function ResponsiveComponent() {
  return (
    <div css={responsiveStyles}>
      Responsive component!
    </div>
  );
}
```

## 🎯 Best Practices

1. **Use styled components for reusable UI elements**
2. **Use css prop for component-specific styles**
3. **Keep styles close to components**
4. **Leverage TypeScript for type-safe styling**
5. **Use CSS variables for consistent theming**
6. **Combine with Tailwind for utility classes where appropriate**

## 🔍 Live Demo

Visit `/emotion-demo` in your application to see Emotion CSS in action with interactive examples!

## 📚 Resources

- [Emotion Documentation](https://emotion.sh/docs/introduction)
- [Styled Components Guide](https://emotion.sh/docs/styled)
- [CSS Prop Documentation](https://emotion.sh/docs/css-prop)
- [TypeScript Support](https://emotion.sh/docs/typescript)

---

Happy styling with Emotion CSS! 🎨
