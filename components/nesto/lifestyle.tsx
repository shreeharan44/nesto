import Image from 'next/image'

export function Lifestyle() {
  return <section className="lifestyle"><div className="lifestyle-image"><Image src="/student-reading.png" alt="Illustration of a student relaxing in a beanbag with a book, plants and warm reading light" fill sizes="(max-width: 760px) 100vw, 50vw" /></div><div className="lifestyle-copy"><p className="eyebrow eyebrow-dark">LIVE · STUDY · RELAX</p><h2>A space to<br />study, rest <em>&amp; grow.</em></h2><div className="short-rule" /><p>Find your rhythm in a place that makes space for all of it.</p></div></section>
}
