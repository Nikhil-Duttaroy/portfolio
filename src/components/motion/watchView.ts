/** Says whether an element is in view, now and each time that changes.
 *  `amount` is how much of it has to show, from 0 to 1. */
export function watchView(
  element: Element,
  tell: (visible: boolean) => void,
  amount = 0
) {
  const observer = new IntersectionObserver(
    // A busy browser hands over several changes at once. The last one counts.
    (changes) => tell(changes.at(-1)!.isIntersecting),
    { threshold: amount }
  );
  observer.observe(element);
  return () => observer.disconnect();
}
