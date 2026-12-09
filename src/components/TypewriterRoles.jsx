import { useEffect, useState } from 'react';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

export default function TypewriterRoles({ roles }) {
  const prefersReducedMotion = useReducedMotionPreference();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState(prefersReducedMotion ? roles[0] : '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayed(roles[0]);
      return undefined;
    }

    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayed.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayed(currentRole.slice(0, displayed.length + 1));
      }, 62);
    } else if (!isDeleting && displayed.length === currentRole.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1650);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(currentRole.slice(0, displayed.length - 1));
      }, 34);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex, roles, prefersReducedMotion]);

  return (
    <span className="inline-flex items-center font-mono text-base font-medium text-cyan-600 dark:text-cyan-300 sm:text-lg">
      <span className="mr-2 text-violet-500">&gt;</span>
      <span>{displayed}</span>
      {!prefersReducedMotion && (
        <span
          className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-cyan-400"
          aria-hidden="true"
        />
      )}
    </span>
  );
}
