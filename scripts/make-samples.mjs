// Generates the three SYNTHETIC demo lists in public/samples/.
// Every row is made up: random first + last names from common Pakistani name
// pools, with gaps deliberately baked in so the report has something to find.
// Run: npm run samples

import { writeFileSync, mkdirSync } from 'node:fs';

let seed = 20261210;
const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const pick = (a) => a[Math.floor(rand() * a.length)];
const between = (lo, hi) => lo + rand() * (hi - lo);
const round = (x, to) => Math.round(x / to) * to;
const gauss = () => {
  let s = 0;
  for (let i = 0; i < 6; i++) s += rand();
  return s / 6;
};

const F = ['Ayesha', 'Fatima', 'Zainab', 'Sana', 'Hira', 'Maryam', 'Amna', 'Saba', 'Nadia', 'Rabia', 'Iqra', 'Kiran', 'Mehwish', 'Sadia', 'Uzma', 'Bushra', 'Samina', 'Shazia', 'Nazia', 'Rukhsana', 'Farzana', 'Nasreen', 'Shabana', 'Asma', 'Huma', 'Sidra', 'Aqsa', 'Khadija', 'Hafsa', 'Anum', 'Mahnoor', 'Areeba', 'Laiba', 'Javeria', 'Tahira', 'Parveen', 'Razia', 'Saima', 'Robina', 'Ghazala', 'Naila', 'Fouzia', 'Sumaira', 'Zahida', 'Shagufta', 'Noreen', 'Tayyaba', 'Mariam', 'Nimra', 'Alishba'];
const M = ['Muhammad Ali', 'Ahmed', 'Bilal', 'Usman', 'Hamza', 'Hassan', 'Imran', 'Kashif', 'Asif', 'Tariq', 'Zubair', 'Faisal', 'Adnan', 'Waqas', 'Shahid', 'Arshad', 'Nadeem', 'Javed', 'Rashid', 'Saleem', 'Naveed', 'Farhan', 'Kamran', 'Junaid', 'Zeeshan', 'Rizwan', 'Abdullah', 'Umar', 'Aslam', 'Akram', 'Sajid', 'Babar', 'Danish', 'Muhammad Usman', 'Ghulam Rasool', 'Abdul Rehman', 'Shoaib', 'Yasir', 'Haroon', 'Waseem', 'Qasim', 'Irfan', 'Khalid', 'Mushtaq', 'Riaz'];
// Names that are genuinely used for both, so the review queue has real work.
const AMBI = ['Noor', 'Shamim', 'Tanveer', 'Nasim', 'Kausar', 'Iqbal', 'Riffat', 'Shaheen', 'Afshan', 'Zafar'];
const LAST = ['Khan', 'Ahmed', 'Malik', 'Butt', 'Qureshi', 'Siddiqui', 'Shah', 'Chaudhry', 'Baloch', 'Abbasi', 'Hussain', 'Akhtar', 'Iqbal', 'Raza', 'Javed', 'Mirza', 'Sheikh', 'Awan', 'Rajput', 'Bhatti', 'Memon', 'Soomro', 'Khattak', 'Afridi', 'Yousafzai', 'Jatoi', 'Gondal', 'Cheema', 'Arain', 'Niazi'];
const F_ONLY_LAST = ['Bibi', 'Begum', 'Kausar', 'Parveen'];

function person(isWoman, { caps = false, markers = false } = {}) {
  let name;
  const r = rand();
  if (r < 0.04) name = pick(AMBI) + ' ' + pick(LAST);
  else if (isWoman) {
    name = pick(F) + ' ' + (rand() < 0.15 ? pick(F_ONLY_LAST) : pick(LAST));
    if (markers && rand() < 0.12) name = (rand() < 0.5 ? 'Mst. ' : '') + name;
    if (markers && rand() < 0.1) name += (rand() < 0.5 ? ' W/O ' : ' D/O ') + pick(M) + ' ' + pick(LAST);
  } else {
    name = pick(M) + ' ' + pick(LAST);
    if (markers && rand() < 0.08) name += ' S/O ' + pick(M) + ' ' + pick(LAST);
  }
  return caps ? name.toUpperCase() : name;
}

function csv(rows) {
  return rows.map((r) => r.map((v) => (/[",]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : v)).join(',')).join('\r\n') + '\r\n';
}

mkdirSync('public/samples', { recursive: true });

// 1. Microfinance loan book: ATL-style CAPS names, branch gaps, smaller loans for women.
{
  const branches = [
    ['Lahore Cantt', 'Lahore', 0.46],
    ['Faisalabad Road', 'Faisalabad', 0.38],
    ['Multan City', 'Multan', 0.29],
    ['Bahawalpur', 'Bahawalpur', 0.24],
    ['Sukkur', 'Sukkur', 0.2],
    ['D.G. Khan', 'Dera Ghazi Khan', 0.11],
    ['Quetta Satellite Town', 'Quetta', 0.08],
    ['Peshawar Saddar', 'Peshawar', 0.14],
  ];
  const purposes = ['Livestock', 'Small shop', 'Tailoring', 'Agri inputs', 'Rickshaw', 'Home enterprise'];
  const rows = [['Loan ID', 'Borrower Name', 'Branch', 'District', 'Loan Amount (PKR)', 'Purpose']];
  for (let i = 0; i < 640; i++) {
    const [branch, district, wShare] = pick(branches);
    const w = rand() < wShare;
    const base = w ? between(25000, 70000) : between(45000, 140000);
    const purpose = w ? pick(['Tailoring', 'Home enterprise', 'Livestock', 'Small shop']) : pick(purposes);
    rows.push([`SMF-${String(10421 + i)}`, person(w, { caps: true, markers: true }), branch, district, round(base, 5000), purpose]);
  }
  writeFileSync('public/samples/sunehri-microfinance-loans.csv', csv(rows));
}

// 2. University scholarship list: departments with very different shares.
{
  const depts = [
    ['Pharmacy', 0.72], ['Education', 0.68], ['English', 0.64], ['Biotechnology', 0.55], ['Economics', 0.41],
    ['Computer Science', 0.27], ['Electrical Engineering', 0.12], ['Mechanical Engineering', 0.06],
  ];
  const provinces = ['Punjab', 'Sindh', 'Khyber Pakhtunkhwa', 'Balochistan', 'Islamabad', 'Gilgit-Baltistan'];
  const rows = [['Applicant Name', 'Department', 'Province', 'Monthly Stipend (PKR)', 'Award']];
  for (let i = 0; i < 420; i++) {
    const [dept, wShare] = pick(depts);
    const w = rand() < wShare;
    const award = rand() < (w ? 0.42 : 0.5) ? 'Full' : 'Partial';
    const stipend = award === 'Full' ? 18000 : round(between(6000, 12000), 500);
    rows.push([person(w), dept, pick(provinces), stipend, award]);
  }
  writeFileSync('public/samples/scholarship-applicants.csv', csv(rows));
}

// 3. Garment factory payroll: women concentrated on the line, scarce in management.
{
  const depts = [
    ['Stitching', 0.71, 32000, 42000], ['Finishing', 0.58, 33000, 43000], ['Quality Assurance', 0.36, 40000, 60000],
    ['Cutting', 0.09, 36000, 48000], ['Warehouse', 0.04, 34000, 42000], ['Admin & HR', 0.33, 55000, 90000],
    ['Line Supervision', 0.12, 60000, 85000], ['Management', 0.07, 150000, 380000],
  ];
  const weights = [42, 18, 8, 12, 8, 5, 5, 2];
  const total = weights.reduce((a, b) => a + b, 0);
  const rows = [['Employee No', 'Employee Name', 'Department', 'Monthly Wage (PKR)']];
  for (let i = 0; i < 560; i++) {
    let r = rand() * total;
    let k = 0;
    while ((r -= weights[k]) > 0) k++;
    const [dept, wShare, lo, hi] = depts[k];
    const w = rand() < wShare;
    const wage = lo + gauss() * (hi - lo) * (w ? 0.82 : 1);
    rows.push([`E-${3100 + i}`, person(w), dept, round(wage, 500)]);
  }
  writeFileSync('public/samples/garment-factory-payroll.csv', csv(rows));
}

console.log('Wrote 3 synthetic samples to public/samples/');
