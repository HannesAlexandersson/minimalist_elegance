
  export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'outlined-primary' | 'outlined-secondary';
    size?: 'sm' | 'md' | 'lg';
    
  };