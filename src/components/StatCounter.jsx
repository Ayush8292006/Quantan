import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function StatCounter({
  end,
  start = 0,
  duration = 2.4,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <span ref={ref} className={`font-heading font-black tracking-tight ${className}`}>
      {isInView ? (
        <CountUp
          start={start}
          end={end}
          duration={duration}
          decimals={decimals}
          separator=","
          prefix={prefix}
          suffix={suffix}
        />
      ) : (
        <span>{prefix}{start}{suffix}</span>
      )}
    </span>
  );
}
