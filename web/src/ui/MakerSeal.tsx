import type { Lang } from '../App'

export default function MakerSeal({ lang }: { lang: Lang }) {
  return (
    <a
      className="maker-seal"
      href="https://github.com/in4mat/sara-3d"
      target="_blank"
      rel="noopener noreferrer"
      title={
        lang === 'pl'
          ? 'Pomysł, projekt, walka z detalami i wykonanie: „Tator” a.k.a. in4mat — zobacz kod na GitHub'
          : 'Idea, design, struggling & implementation by “Tator” a.k.a. in4mat — view on GitHub'
      }
    >
      <span className="maker-seal-star" aria-hidden="true">
        ✦
      </span>
      <span className="maker-seal-role">
        {lang === 'pl' ? 'Pomysł & wykonanie:' : 'Crafted by'}
      </span>
      <span className="maker-seal-name">
        {lang === 'pl' ? '„Tator” a.k.a. in4mat' : '“Tator” a.k.a. in4mat'}
      </span>
    </a>
  )
}
