export default function LinkArrow({direction = 'diagonal'}: {direction?: 'diagonal' | 'right' | 'left'}) {
  return (
    <svg aria-hidden="true" focusable="false" width="1em" height="1em" viewBox="0 0 16 16" fill="none" style={{ display: 'inline-block', verticalAlign: '-0.12em' }}>
      <path d={direction === 'diagonal' ? 'M3.5 12.5l9-9m-8 0h8v8' : direction === 'right' ? 'M2 8h12m-5-5 5 5-5 5' : 'M14 8H2m5-5L2 8l5 5'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
