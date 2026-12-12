import { useMemo } from 'react';
import { useLang } from '../i18n/index.jsx';

// Made-up people, read live by the model so the example can never drift from it.
const ROWS = [
  ['Ayesha Khan', 'Lahore'],
  ['Muhammad Bilal', 'Quetta'],
  ['Rukhsana Bibi', 'Multan'],
  ['Imran Ali', 'Lahore'],
  ['Tanveer', 'Quetta'],
];

export function Goal({ model }) {
  const { t } = useLang();
  const g = t.goal;

  const reads = useMemo(
    () =>
      model &&
      ROWS.map(([name]) => {
        const p = model.predict(name);
        if (p.confidence < 0.8) return 'unsure';
        return p.label === 'Female' ? 'woman' : 'man';
      }),
    [model],
  );
  const count = (k) => reads.filter((r) => r === k).length;
  const word = { woman: t.reader.woman, man: t.reader.man, unsure: g.check };

  return (
    <section id="goal" className="section section-goal" aria-labelledby="goal-title">
      <div className="goal-copy">
        <h2 id="goal-title" className="section-title">{g.title}</h2>
        <p>{g.p1}</p>
        <p>{g.p2}</p>
        <p>{g.p3}</p>
        <p className="goal-say">{g.say(<span lang="ur" dir="rtl" className="word-ur">پہچان</span>)}</p>
      </div>

      <div className="register">
        <table>
          <caption>{g.caption}</caption>
          <thead>
            <tr>
              <th scope="col">{g.cols[0]}</th>
              <th scope="col">{g.cols[1]}</th>
              <th scope="col" className="register-new">{g.cols[2]}</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([name, branch], i) => (
              <tr key={name}>
                <td className="register-name"><bdi>{name}</bdi></td>
                <td><bdi>{branch}</bdi></td>
                <td className="register-new">
                  {reads && (
                    <span className={`stamp is-${reads[i]}`} style={{ '--i': i }}>
                      {word[reads[i]]}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="register-total">{reads ? g.total(count('woman'), count('man'), count('unsure')) : g.waiting}</p>
      </div>
    </section>
  );
}
