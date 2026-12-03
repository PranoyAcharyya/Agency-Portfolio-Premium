export function SplitChars({ text, className = '' }) {
    return (<>
			{Array.from(text).map((char, i) => <span data-ev-id="ev_4f996e6aae" key={i} aria-hidden="true" className={`inline-block will-change-transform ${className}`}>
					{char === ' ' ? '\u00A0' : char}
				</span>)}
		</>);
}
export function SplitWords({ text, className = '' }) {
    return (<>
			{text.split(' ').map((word, i) => <span data-ev-id="ev_6a69edc524" key={i} className={`inline-block ${className}`}>
					{word}&nbsp;
				</span>)}
		</>);
}
