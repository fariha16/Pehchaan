// English copy. Every key here has a twin in ur.jsx (npm test checks that).
const B = ({ children }) => <strong>{children}</strong>;

export const en = {
  title: 'Pehchaan · Every name carries a presence',
  skip: 'Skip to the list reader',
  home: 'Pehchaan, home',
  navLabel: 'Sections',
  nav: { goal: "What it's for", audit: 'Read a list', how: 'How it works', care: 'Limits' },
  pill: 'Runs in your browser',
  langLabel: 'Language',

  hero: {
    title: (
      <>
        <span className="lettered-line">Every <span className="lettered-pink">name</span></span>{' '}
        <span className="lettered-line">carries a <span className="lettered-teal">presence.</span></span>
      </>
    ),
    lede: 'Many lists in Pakistan record names but not gender. Pehchaan estimates it from how each name is spelled, so a loan book, payroll or class roll can be counted without asking everyone again.',
    cta: 'Read a whole list',
    proof: (
      <>
        Trained on <B>2.46 million</B> names labelled from ID cards · <B>98.3%</B> accurate on 492k it never saw
      </>
    ),
  },

  goal: {
    title: 'What Pehchaan is for',
    p1: 'Banks, employers, universities and welfare programmes get asked a simple question: how many women and how many men are on your list? Many can’t answer, because the list only has names.',
    p2: 'Pehchaan fills in that missing column. It reads each name, estimates whether it belongs to a woman or a man, then gives you the totals, the split by branch or department, and how amounts such as loans and salaries compare.',
    p3: 'It is a counting tool, not a campaign. Women and men are counted by the same rules, and the result is whatever the list shows: a difference in either direction, or none at all. What to make of the numbers is up to you.',
    say: (ur) => (
      <>
        <B>Pehchaan</B> {ur} is said <B>peh-chaan</B>. It is the Urdu word for recognising someone.
      </>
    ),
    caption: 'A list with names only, and the column Pehchaan adds',
    cols: ['Name', 'Branch', 'Gender'],
    check: 'To check',
    total: (w, m, u) => `${w} women, ${m} men${u ? `, ${u} to check` : ''}`,
    waiting: 'Loading the model',
  },

  reader: {
    label: 'Read a name',
    read: 'Read',
    offline: 'Offline',
    loading: 'Loading',
    hint: 'Any Pakistani name, in English letters. It never leaves this page.',
    empty: 'Type a name first, for example Ayesha Khan.',
    urduScript: 'Pehchaan only reads names in English letters for now. Type Ayesha, not عائشہ.',
    modelError: (e) => `The model didn't load (${e}). Refresh to try again.`,
    tryThese: 'Try',
    woman: 'Woman',
    man: 'Man',
    either: 'Could be either',
    balanceAria: (w, m) => `${w}% woman, ${m}% man`,
    womanPct: (p) => `woman ${p}`,
    manPct: (p) => `man ${p}`,
    towardsWoman: 'woman',
    towardsMan: 'man',
    relation: (marker) => (
      <>
        Read from the <B>{marker}</B> marker ({{ 'S/O': 'son of', 'W/O': 'wife of', 'D/O': 'daughter of' }[marker]}). The name after it belongs to a{' '}
        {marker === 'W/O' ? 'husband' : 'father'}, so Pehchaan sets it aside.
      </>
    ),
    given: (given, surname) => (
      <>
        The full name was a close call, so Pehchaan took a second look at the given name <B>{given}</B> on its own. Surnames like “{surname}” are shared by women and men.
      </>
    ),
    patterns: 'Letter patterns that swayed it',
    patternsFoot: '‹ and › mark the start and end of a word.',
    noPatterns: 'None of these letters appeared in the 2.46 million training names, so this is close to a coin toss.',
  },

  audit: {
    title: 'Read a whole list',
    lede: 'Open a sample or bring your own: customers, staff, students, members. Pehchaan reads every name, asks you about the ones it isn’t sure of, and reports the count overall, by group and by amount.',
    stepsAria: 'Steps',
    phases: ['Load', 'Read', 'Review', 'Report'],
    toCheck: (n) => `${n} to check`,
    settled: 'all settled',
    samples: {
      loans: {
        title: 'Microfinance loan book',
        blurb: 'Sunehri Microfinance: 640 borrowers across 8 branches, with loan amounts. Names in CAPS, some with W/O and D/O.',
      },
      scholarships: {
        title: 'Scholarship awards',
        blurb: 'A university: 420 students across 8 departments, with monthly stipends.',
      },
      payroll: {
        title: 'Factory payroll',
        blurb: 'A garment exporter: 560 workers from the stitching line to management, with monthly wages.',
      },
    },
    sampleTag: 'Made-up data · open it',
    sampleLabel: (title) => `${title} (made-up data)`,
    pastedLabel: (n) => `${n} pasted names`,
    ownTitle: 'Or bring your own list',
    ownText: 'A CSV with a column of names. Any other columns (district, department, salary, loan size) become comparisons.',
    choose: 'Choose a CSV',
    paste: 'Paste names',
    pasteLabel: 'One name per line',
    pasteUse: 'Use these names',
    privacy: 'The file is read by this tab only. Nothing is uploaded, stored or logged.',
    meta: (rows, cols) => `${rows} rows · ${cols} columns`,
    another: 'Choose another list',
    fName: 'Which column has the names?',
    fGroup: 'Compare women and men across',
    fAmount: 'Compare an amount (pay, loan, stipend)',
    fThreshold: (p) => `Send names below ${p} sure to review`,
    none: 'Nothing',
    previewAria: 'First rows of the list',
    running: (p) => `Reading… ${p}`,
    run: (n) => `Read ${n} names`,
    doneMeta: (rows, p) => `${rows} rows read · review threshold ${p}`,
    changeCols: 'Change columns',
    newList: 'New list',
    err: {
      noRows: () => 'That file has a header row but no names under it.',
      sample: () => 'The sample list did not load. Check your connection and try again.',
      big: (mb) => `That file is ${mb} MB. Pehchaan reads up to 30 MB in the browser; split the list and read it in parts.`,
      excel: () => 'Pehchaan reads CSV. In Excel or Google Sheets, use File → Save as / Download → CSV, then drop that file here.',
      blank: () => 'That file looks empty.',
      unreadable: () => 'The browser could not read that file.',
      pasteEmpty: () => 'Paste at least one name, one per line.',
    },
  },

  report: {
    aria: 'Report',
    women: 'women',
    men: 'men',
    lede: (n, w, m) => (
      <>
        Of the {n} people Pehchaan could read, <B>{w}</B> are women and <B>{m}</B> are men.
      </>
    ),
    range: (wl, wh, ml, mh, n) => (
      <>
        Until the {n} unsure names are checked, women could be anywhere from <B>{wl}</B> to <B>{wh}</B>, and men from <B>{ml}</B> to <B>{mh}</B>.
      </>
    ),
    settled: (n) => `Every name is settled${n ? `, ${n} of them by you` : ''}.`,
    stripeAria: (w, u, m) => `${w} women, ${u} unsure, ${m} men`,
    kWomen: 'Women',
    kMen: 'Men',
    kUnsure: 'Unsure',
    kBlank: 'Blank names',
    // `first` is whoever the typical amount is higher for, so neither side is the fixed yardstick.
    money: (menHigher, fig) => (
      <>
        For every <B>100</B> the typical {menHigher ? 'man' : 'woman'} gets, the typical {menHigher ? 'woman' : 'man'} gets {fig}.
      </>
    ),
    moneyNote: (wp, ws, ms) => `These are medians. Women are ${wp} of the people here and receive ${ws} of the total; men receive ${ms}. The list shows the difference, not the reason for it.`,
    groups: (g) => <>Women and men by {g}</>,
    groupsKey: (p) => `The line marks women’s share of the whole list (${p}).`,
    groupsMore: (n) => ` Showing 14 of ${n}; the download has all of them.`,
    download: 'Download CSV with a gender column',
    copy: 'Copy summary for a report',
    copied: 'Copied',
    note: "Estimates from name spelling, for counting groups. Don't use them to decide anything about one person.",
    sum: {
      head: (label, n) => `Women and men in “${label}” (${n} names), estimated from name spelling with Pehchaan.`,
      count: (w, m, wl, wh, u, r) => `Women are an estimated ${w} and men ${m} (women’s range ${wl} to ${wh}, with ${u} uncertain names${r ? `; ${r} names checked by hand` : ''}).`,
      groups: (g, lo, loKey, hi, hiKey) => `By ${g}, women’s share runs from ${lo} (${loKey}) to ${hi} (${hiKey}).`,
      money: (c, w, m) => `${c}: the median is ${w} for women and ${m} for men.`,
      method: 'Method: character n-gram logistic regression trained on 2.46M Pakistani names labelled from ID cards (98.3% accuracy on held-out names). Estimate for the group, not for any individual.',
    },
  },

  review: {
    aria: 'Names to check',
    title: 'Check these names',
    open: (n) => `${n} names the model couldn't settle. Each one you mark updates the report.`,
    allDone: 'All settled. The report now uses your answers.',
    nothing: 'Nothing to check: every name cleared the threshold.',
    tabOpen: (n) => `To check · ${n}`,
    tabDone: (n) => `Checked · ${n}`,
    woman: 'Woman',
    man: 'Man',
    cant: "Can't tell",
    cantTitle: 'Leave this name out of the count',
    undo: 'Undo',
    mark: (n) => `Mark ${n}`,
    more: (n) => `Show ${n} more`,
  },

  how: {
    title: 'How it reads a name',
    lede: 'No dictionary of names and no lookup table. Just spelling, learned from millions of real registrations.',
    s1t: 'Labels from ID cards',
    s1: "For individuals, the tax number in FBR's Active Taxpayer List is the CNIC. Its last digit is odd for men and even for women (NADRA's own rule), so every one of 2.46 million names came with a true label. Nobody guessed.",
    cnicAria: 'Example CNIC with the last digit highlighted',
    cnicNote: 'even means woman',
    s2t: 'Names become letter patterns',
    s2: (w) => <>Each name is cut into overlapping 2, 3 and 4-letter pieces, with ‹ and › marking where a word starts and ends. Here is “{w}”:</>,
    s2aria: (w) => `Letter patterns in ${w}`,
    s3t: 'A weight for every pattern',
    s3: (
      <>
        TF-IDF scores each piece, and a logistic regression learns how much each of <B>29,373</B> patterns leans woman or man. Only about 19% of filers
        are women, so the two classes were balanced to keep the model from defaulting to “man”.
      </>
    ),
    mCap: 'Held-out test, 492k names',
    mCols: ['Precision', 'Recall', 'F1'],
    mWomen: 'Women',
    mMen: 'Men',
    s4t: 'Shipped to your browser',
    s4: 'The trained weights are exported as a 680 KB file and the same maths runs here in JavaScript. Your list never touches a server, which is what makes it safe for payrolls and beneficiary rolls.',
    s4x: (
      <>
        On top of the model: <B>D/O, W/O, S/O</B> markers are read directly, and a close call gets a second look at the given name alone, because surnames
        like Jatoi or Memon are shared by women and men.
      </>
    ),
  },

  care: {
    title: 'Use it with care',
    items: [
      ['Counts, not labels.', "Pehchaan estimates how many women and men are on a list. It cannot know any one person's gender, and it should never decide anything about them."],
      ['Uncertainty is shown, not hidden.', 'Unsure names stay unsure until a person checks them, and the headline figures come with their range.'],
      ['Two boxes is a limit.', "The training labels have two values because the CNIC rule it learned from does. People who fit neither, or whose ID doesn't match them, are not seen by this model."],
      ['Your list stays with you.', 'No upload, no account, no analytics on what you read. Close the tab and it is gone.'],
    ],
  },

  footer: {
    credit: (
      <>
        Made by <B>Fariha</B>. Designed to slot into a larger reporting system, wherever a list is missing its gender column.
      </>
    ),
    sources: 'Where the data comes from',
    s1: 'Training names: FBR Active Taxpayer List, labelled from the last digit of the CNIC',
    s2: 'Demo lists on this page are made up. No real person appears in them.',
  },
};
