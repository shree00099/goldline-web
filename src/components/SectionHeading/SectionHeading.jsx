import './SectionHeading.css'

/**
 * Section title block.
 * layout="stack" (default): marker, title, intro stacked.
 * layout="split": title on the left, intro on the right (desktop).
 */
export default function SectionHeading({ index, label, title, intro, layout = 'stack', as: H = 'h2', light = false, id, children }) {
  return (
    <div className={`sh sh--${layout} ${light ? 'sh--light' : ''}`}>
      <div className="sh__head">
        {(index || label) && (
          <p className="index sh__index">
            {index && <b>{index}</b>}
            {label && <span>{label}</span>}
          </p>
        )}
        <H className="sh__title" id={id}>{title}</H>
      </div>
      {(intro || children) && (
        <div className="sh__intro">
          {intro && <p>{intro}</p>}
          {children}
        </div>
      )}
    </div>
  )
}
