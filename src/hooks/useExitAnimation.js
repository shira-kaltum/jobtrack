import { useLayoutEffect, useRef } from 'react'

/**
 * Lets a pop-up close smoothly even though React removes it at once:
 * when the element leaves the page, a still copy of it stays for a moment with the class "is-leaving"
 * (CSS plays the closing animation on it) and is then removed. The copy is hidden from screen readers
 * and cannot be clicked or focused. Nothing happens under prefers-reduced-motion.
 *
 * ref: the pop-up's outer element. active: true while it is shown (for pop-ups that the same
 * component shows and hides); leave it out for a component that unmounts with its pop-up.
 * animate(copy): optional – plays the closing in JavaScript instead (e.g. the update window shrinking
 * back into its button) and returns the Animation; the copy is removed when it ends.
 */
export default function useExitAnimation(ref, active = true, animate = null) {
  const animateRef = useRef(animate)
  animateRef.current = animate

  useLayoutEffect(() => {
    const node = ref.current
    if (!active || !node) return undefined
    const parent = node.parentNode

    return () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const ghost = node.cloneNode(true)
      ghost.classList.add('is-leaving')
      ghost.setAttribute('aria-hidden', 'true')
      ghost.inert = true
      ghost.removeAttribute('id')
      ghost.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'))

      // Wait until React has finished: if the element is still on the page (React's development
      // double run), nothing closed, so no copy is needed
      queueMicrotask(() => {
        if (node.isConnected || !parent?.isConnected) return
        parent.appendChild(ghost)
        const remove = () => ghost.remove()
        const animation = animateRef.current?.(ghost)
        if (animation) animation.finished.then(remove, remove)
        // Only its own closing animation counts (not one of the parts inside it)
        else ghost.addEventListener('animationend', (e) => e.target === ghost && remove())
        setTimeout(remove, 1000) // in case no animation runs
      })
    }
  }, [ref, active])
}
