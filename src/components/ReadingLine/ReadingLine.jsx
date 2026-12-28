import './ReadingLine.css'

/**
 * While the (dummy) AI reads the message: a thin blue line with a soft trail passes over the text,
 * top to bottom, again and again. Put it inside the element that holds the text (position: relative).
 * Hidden from screen readers (the button already says "מזהה" and is busy). Still under reduced motion.
 */
export default function ReadingLine() {
  return (
    <span className="reading-line" aria-hidden="true">
      <span className="reading-line-scan" />
    </span>
  )
}
