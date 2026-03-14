import React from 'react';

const CHAKRA_PROPS = new Set([
  'align',
  'alignItems',
  'bg',
  'borderBottom',
  'borderColor',
  'borderRadius',
  'borderWidth',
  'boxShadow',
  'color',
  'cursor',
  'display',
  'flex',
  'flexDirection',
  'fontFamily',
  'fontSize',
  'fontWeight',
  'gap',
  'height',
  'justifyContent',
  'lineHeight',
  'margin',
  'marginBottom',
  'marginLeft',
  'marginRight',
  'marginTop',
  'maxWidth',
  'minHeight',
  'minWidth',
  'noOfLines',
  'opacity',
  'overflow',
  'padding',
  'paddingBottom',
  'paddingLeft',
  'paddingRight',
  'paddingRight',
  'paddingTop',
  'position',
  'right',
  'textAlign',
  'top',
  'width',
  'zIndex',
  '_focus',
  '_hover',
  'backgroundColor',
  'filter',
  'invalid',
  'paddingRight',
]);

function filterProps(props: Record<string, any>) {
  const filtered: Record<string, any> = {};
  for (const key of Object.keys(props)) {
    if (!CHAKRA_PROPS.has(key)) {
      filtered[key] = props[key];
    }
  }
  return filtered;
}

const createComponent = (name: string) => {
  const Component = React.forwardRef<HTMLElement, any>(({children, as, ...props}, ref) => {
    const Tag = as || 'div';
    const domProps = filterProps(props);
    return (
      <Tag ref={ref} {...domProps}>
        {children}
      </Tag>
    );
  });
  Component.displayName = name;
  return Component;
};

export const Box = createComponent('Box');
export const VStack = createComponent('VStack');
export const HStack = createComponent('HStack');
export const Text = createComponent('Text');
export const Heading = createComponent('Heading');
export const Center = createComponent('Center');
export const Span = createComponent('Span');
export const Image = ({filter: _f, ...props}: any) => <img {...props} />;

export const Input = React.forwardRef<HTMLInputElement, any>((props, ref) => {
  const domProps = filterProps(props);
  return <input ref={ref} {...domProps} />;
});
Input.displayName = 'Input';

export const Textarea = React.forwardRef<HTMLTextAreaElement, any>((props, ref) => {
  const domProps = filterProps(props);
  return <textarea ref={ref} {...domProps} />;
});
Textarea.displayName = 'Textarea';

export const Button = React.forwardRef<HTMLButtonElement, any>(
  ({children, loading, ...props}, ref) => {
    const domProps = filterProps(props);
    return (
      <button ref={ref} {...domProps}>
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';

export const FieldRoot = createComponent('FieldRoot');
export const FieldLabel = createComponent('FieldLabel');
export const FieldErrorText = createComponent('FieldErrorText');
export const SkeletonText = () => <div data-testid="skeleton" />;
export const SkeletonCircle = () => <div data-testid="skeleton-circle" />;

export const Avatar = {
  Root: createComponent('AvatarRoot'),
  Fallback: createComponent('AvatarFallback'),
};

export const ChakraProvider = ({children}: {children: React.ReactNode}) => <>{children}</>;
