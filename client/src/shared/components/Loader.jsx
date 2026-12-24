import React from 'react';

const Loader = ({ size = 'md', text }) => {
  const sizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div role="status" aria-label={text || "Loading"} className="flex flex-col items-center justify-center py-8">
      <div
        aria-hidden="true" className={`${sizeClasses[size]} border-4 border-primary-200 border-t-primary-600 rounded-full motion-safe:animate-spin`}
      ></div>
      {text && <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">{text}</p>}
    </div>
  );
};

export default Loader;
