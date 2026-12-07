import type { Lang } from '../App'

export default function MakerSeal({ lang }: { lang: Lang }) {
  return (
    <a
      className="maker-seal"
      href="https://in4mat.github.io"
      target="_blank"
      rel="noopener noreferrer"
      title={
        lang === 'pl'
          ? 'Pomysł, projekt, walka z detalami i wykonanie: „Tator” aka in4mat — odwiedź in4mat.github.io'
          : 'Idea, design, struggling & implementation by “Tator” a.k.a. in4mat — visit in4mat.github.io'
      }
    >
      <span className="maker-seal-star" aria-hidden="true">
        ✦
      </span>
      <span className="maker-seal-role">
        {lang === 'pl' ? 'Pomysł & wykonanie:' : 'Crafted by'}
      </span>
      <span className="maker-seal-name">
        {lang === 'pl' ? '„Tator” aka in4mat' : '“Tator” a.k.a. in4mat'}
      </span>
    </a>
  )
}
