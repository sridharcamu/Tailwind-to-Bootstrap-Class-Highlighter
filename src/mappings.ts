export const tailwindToBootstrap: { [key: string]: string } = {
  // Flexbox & Grid
  'flex': 'd-flex',
  'inline-flex': 'd-inline-flex',
  'flex-row': 'flex-row',
  'flex-row-reverse': 'flex-row-reverse',
  'flex-col': 'flex-column',
  'flex-col-reverse': 'flex-column-reverse',
  'items-start': 'align-items-start',
  'items-center': 'align-items-center',
  'items-end': 'align-items-end',
  'items-baseline': 'align-items-baseline',
  'items-stretch': 'align-items-stretch',
  'justify-start': 'justify-content-start',
  'justify-center': 'justify-content-center',
  'justify-end': 'justify-content-end',
  'justify-between': 'justify-content-between',
  'justify-around': 'justify-content-around',
  'justify-evenly': 'justify-content-evenly',
  
  // Display
  'block': 'd-block',
  'inline-block': 'd-inline-block',
  'inline': 'd-inline',
  'hidden': 'd-none',
  'grid': 'd-grid',
  
  // Spacing (margin) - Only include classes where Tailwind differs from Bootstrap
  'ml-1': 'ms-1',
  'ml-2': 'ms-2',
  'ml-3': 'ms-3',
  'ml-4': 'ms-4',
  'ml-5': 'ms-5',
  'ml-auto': 'ms-auto',
  'mr-1': 'me-1',
  'mr-2': 'me-2',
  'mr-3': 'me-3',
  'mr-4': 'me-4',
  'mr-5': 'me-5',
  'mr-auto': 'me-auto',
  
  // Spacing (padding) - Only include classes where Tailwind differs from Bootstrap
  'pl-1': 'ps-1',
  'pl-2': 'ps-2',
  'pl-3': 'ps-3',
  'pl-4': 'ps-4',
  'pl-5': 'ps-5',
  'pr-1': 'pe-1',
  'pr-2': 'pe-2',
  'pr-3': 'pe-3',
  'pr-4': 'pe-4',
  'pr-5': 'pe-5',
  
  // Text - Only include classes where Tailwind differs from Bootstrap
  'text-left': 'text-start',
  'text-right': 'text-end',
  'font-bold': 'fw-bold',
  'font-semibold': 'fw-semibold',
  'font-normal': 'fw-normal',
  'font-light': 'fw-light',
  'italic': 'fst-italic',
  'uppercase': 'text-uppercase',
  'lowercase': 'text-lowercase',
  'capitalize': 'text-capitalize',
  'text-xs': 'fs-6',
  'text-sm': 'fs-6',
  'text-base': 'fs-5',
  'text-lg': 'fs-4',
  'text-xl': 'fs-3',
  'text-2xl': 'fs-2',
  'text-3xl': 'fs-1',
  
  // Colors - Only include classes where Tailwind differs from Bootstrap
  'text-black': 'text-dark',
  'bg-black': 'bg-dark',
  
  // Border - Only include classes where Tailwind differs from Bootstrap
  'border-t': 'border-top',
  'border-b': 'border-bottom',
  'border-l': 'border-start',
  'border-r': 'border-end',
  'rounded-sm': 'rounded-1',
  'rounded-md': 'rounded-2',
  'rounded-lg': 'rounded-3',
  'rounded-full': 'rounded-circle',
  
  // Width - Only include classes where Tailwind differs from Bootstrap
  'w-full': 'w-100',
  
  // Height - Only include classes where Tailwind differs from Bootstrap
  'h-full': 'h-100',
  
  // Position
  'static': 'position-static',
  'fixed': 'position-fixed',
  'absolute': 'position-absolute',
  'relative': 'position-relative',
  'sticky': 'position-sticky',
  
  
  // Shadow - Only include classes where names differ
  
  // Visibility - Only include classes where names differ
  
  // Grid
  'col-span-1': 'col-1',
  'col-span-2': 'col-2',
  'col-span-3': 'col-3',
  'col-span-4': 'col-4',
  'col-span-5': 'col-5',
  'col-span-6': 'col-6',
  'col-span-7': 'col-7',
  'col-span-8': 'col-8',
  'col-span-9': 'col-9',
  'col-span-10': 'col-10',
  'col-span-11': 'col-11',
  'col-span-12': 'col-12',
};