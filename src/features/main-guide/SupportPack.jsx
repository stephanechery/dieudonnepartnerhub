import React from 'react';

// Lead with the selected section instead of scrolling past context in a long
// dialog. Retain the full source pack and its original text for sharing.
export default function SupportPack({ text, focus }) {
  const [intro, ...sections] = text.split('\n\n');
  const index = focus ? sections.findIndex(part => part.startsWith(focus + ':\n')) : -1;
  if (index > 0) sections.unshift(...sections.splice(index, 1));

  return (
    <div className="guide-pack" data-no-translate="true">
      <p>{intro}</p>
      {sections.map((paragraph, i) => {
        const [label, ...lines] = paragraph.split(':\n');
        if (!lines.length) return <p key={i}>{paragraph}</p>;
        const selected = label === focus;
        const items = lines.join(':\n').split('\n');
        return (
          <section key={i}>
            <h3 tabIndex={selected ? -1 : undefined} data-pack-focus={selected || undefined}>{label}</h3>
            {items.every(line => line.startsWith('- ')) ? (
              <ul>{items.map((item, j) => <li key={j}>{item.slice(2)}</li>)}</ul>
            ) : <p>{items.join('\n')}</p>}
          </section>
        );
      })}
    </div>
  );
}
