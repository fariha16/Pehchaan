# Pehchaan (پہچان): every name carries a presence

**Live:** _add the Netlify link here_ · **Straight to a finished report:** `/?sample=loans` · **A name already read:** `/?name=Ayesha%20Khan` · **In Urdu:** `/?lang=ur`

Pehchaan counts the women and men on a list that only recorded names. Drop in a CSV of borrowers, employees, students or beneficiaries, and it reports both shares overall, by any group (branch, department, district), and compares any money column (loan size, wage, stipend). Names it isn't sure about go to a review queue for a person to settle. Everything runs in the browser, so no names are ever uploaded.

_Pehchaan_ (say peh-chaan) is the Urdu word for recognising someone. The whole site reads in English or Urdu.

## The problem

Banks, employers, universities and welfare programmes are asked how many women and how many men they serve. Many of the lists they hold (loan books, payrolls, scholarship rolls, beneficiary registers) only have names, so someone counts by hand or nobody does.

Pehchaan fills in that missing column. It is a counting tool, not a campaign: women and men are counted by the same rules, and the result is whatever the list shows, whether that is a difference in either direction or none. It is designed to slot into a larger reporting system wherever a list is missing its gender column.

## What it does

- **Read a name:** type any Pakistani name and see the verdict, how sure the model is, and the letter patterns that swayed it.
- **Audit a list:** CSV upload, drag and drop, or paste. Detects the name, group and amount columns automatically.
- **Honest uncertainty:** the headline shares come with a range; unsure names are counted as unsure, not guessed.
- **Human review:** mark unsure names as woman, man or can't tell, and the report updates live.
- **Amounts compared:** "for every 100 the typical man gets, the typical woman gets X" (or the other way round, whichever the list shows), plus each side's share of the total.
- **English and Urdu:** a switch in the top bar turns the whole page into Urdu, set right to left in Nastaliq. Open reports and error messages follow the switch, and `?lang=ur` links straight to it.
- **Export:** download the original CSV with `pehchaan_gender`, `pehchaan_p_woman` and `pehchaan_basis` columns, or copy a ready-written summary paragraph.
- **Three synthetic demo lists:** a microfinance loan book, scholarship awards and a factory payroll (`npm run samples` regenerates them). No real person appears in them.

## How the model works

1. **Labels from ID cards.** For individuals, the tax number in FBR's Active Taxpayer List is the CNIC, whose last digit is odd for men and even for women (NADRA's rule). That gave 2.46 million names with true labels.
2. **Features.** Character n-grams (2 to 4 letters, word-boundary aware), TF-IDF weighted.
3. **Classifier.** Logistic regression with `class_weight='balanced'`, because only about 19% of filers are women.
4. **In the browser.** The 29,373 weights are exported to `public/model.json` (680 KB) and the same maths is reimplemented in `src/lib/model.js`.

Held-out test on 492k names: **98.3%** accuracy. Women: precision 93.5%, recall 97.5%. Men: precision 99.4%, recall 98.4%.

### Added on top of the model

- **Relation markers.** `D/O`, `W/O` and `S/O` (daughter, wife or son of) settle the read directly, and the father's or husband's name after them is ignored.
- **Given-name second look.** Surnames such as Jatoi, Memon or Soomro are shared by women and men and can drag a read toward "unsure". When the full name scores below 90% confidence, Pehchaan re-reads the given name alone (skipping prefixes such as Muhammad, Syed or Mst.). On 2,850 synthetic first-name + surname pairs this cut the unsure rate from 10.1% to 4.1%, with no wrong reads among the names it decided.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # model, audit and translation checks
npm run build      # production build in dist/
```

## Deploy to Netlify

`netlify.toml` is already configured (build `npm run build`, publish `dist`, security headers). Either:

- **Git:** push this folder to GitHub, then in Netlify choose *Add new project → Import an existing project*, pick the repo and deploy, or
- **Drag and drop:** run `npm run build` and drop the `dist/` folder onto <https://app.netlify.com/drop>.

## Limits, stated plainly

- It estimates gender from spelling, for **counting groups**. It must never be used to decide anything about an individual.
- The labels are binary because CNICs are. People who are neither, or whose ID doesn't match them, are not seen by this model.
- It reads names written in English letters. Urdu-script names are not supported yet.
- Trained on taxpayers, who skew urban and male; names from under-represented regions may read less reliably.

## Project structure

```
src/lib/model.js        model loading, n-grams, TF-IDF, logistic regression, explanations
src/lib/audit.js        CSV parsing, column detection, summary statistics, export
src/i18n/               English and Urdu copy, language switch
src/components/         Goal, NameReader, Audit, Report, ReviewQueue, hand-drawn ornaments
public/model.json       exported model weights
public/samples/         synthetic demo lists
scripts/                sample generator and tests
```

## Credits

Built by Fariha. The classifier weights and training pipeline come from the `name-gender-classifier` project (MIT licence, see `LICENSE`).
