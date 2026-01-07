export default function Debounce(func: () => void, delay: number) {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: any[]) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args as Parameters<typeof func>), delay);
  };
}   