export const Card = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`bg-surface rounded-lg shadow-lg p-6 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
