import Photo from '../components/Photo';
import { useState } from 'react';
import ProductSite, { Features, Scenario } from '../components/ProductSite';

const STOPS = [
  ['Reception', 'Asha is registered and given token 14.', 'Registration', 100],
  ['Doctor', 'Dr Kumar sees her past visits, then asks for a blood test.', 'Consultation', 400],
  ['Lab', 'The sample is labelled with her record. The result goes to the doctor.', 'Blood test', 650],
  ['Pharmacy', 'The prescription is already there when she reaches the counter.', 'Medicines', 320],
  ['Billing', 'Every charge is on one invoice. Nobody collects slips from four rooms.', null, 0],
];

function Visit() {
  const [i, setI] = useState(1);
  const lines = STOPS.slice(0, i + 1).filter((s) => s[2]);
  const total = lines.reduce((a, s) => a + s[3], 0);
  const last = i === STOPS.length - 1;
  return (
    <div className="visit">
      <ol>
        {STOPS.map(([n], k) => (
          <li key={n} className={k < i ? 'done' : k === i ? 'here' : ''}>
            <button aria-current={k === i ? 'step' : undefined} onClick={() => setI(k)}>{n}</button>
          </li>
        ))}
      </ol>
      <div className="visit-body" aria-live="polite">
        <div className="visit-now">
          <span>Token 14, Asha M.</span>
          <h2>{STOPS[i][0]}</h2>
          <p>{STOPS[i][1]}</p>
          <button className="btn btn-main" onClick={() => setI(last ? 0 : i + 1)}>{last ? 'Start again' : `Go to ${STOPS[i + 1][0].toLowerCase()}`}</button>
        </div>
        <div className="visit-bill">
          <h3>Invoice so far</h3>
          <dl>{lines.map((s) => <div key={s[2]}><dt>{s[2]}</dt><dd>₹{s[3]}</dd></div>)}</dl>
          <p><span>Total</span><b>₹{total.toLocaleString('en-IN')}</b></p>
        </div>
      </div>
      <p className="demo-note">Try it: follow one patient through the building. Sample data.</p>
    </div>
  );
}

export default function Health() {
  return (
    <ProductSite
      id="health"
      links={[['#features', 'Features'], ['#in-practice', 'In practice']]}
      action={['#talk', 'Register interest']}
      contactTitle="Help shape RASMIQ Health."
      contactText="Health is in development. If you run a clinic or hospital, tell us which desk has the longest queue. We would like to start there."
    >
      <section className="phero">
        <div className="wrap">
          <h1>One patient, one record, every department</h1>
          <div className="phero-side"><p className="lead">RASMIQ Health connects reception, doctors, lab, pharmacy, wards and billing in clinics and hospitals. Coming soon.</p></div>
          <Visit />
        </div>
      </section>
      <Photo name="hospital" className="photo-band" alt="A surgeon at work under a theatre light" />
      <Features
        title="What we are building"
        text="Seven workspaces that share the same patient record."
        groups={[
          ['Overview', ['Today’s visits at a glance', 'What is waiting in each department']],
          ['Patients', ['One record for each patient', 'Past visits in date order']],
          ['Appointments', ['Bookings by doctor and time', 'Follow-up visits booked at the desk']],
          ['Wards', ['Which patient is in which bed', 'Admission and discharge']],
          ['Lab', ['Test requests from the doctor', 'Results attached to the patient']],
          ['Pharmacy', ['Prescriptions sent to the counter', 'Dispensing requests tracked']],
          ['Invoices', ['All charges on one invoice', 'Draft, unpaid and paid at a glance', 'Cash, bank and UPI']],
        ]}
      />
      <Scenario
        title="A Monday at a thirty-bed hospital"
        intro="The busiest morning of the week, with two doctors and one lab."
        steps={[
          ['08:00', 'Ward handover', 'The day nurse opens the same bed list the night nurse has just updated.'],
          ['09:20', 'Outpatients', 'Patients are called by token. A returning patient’s last visit is already open.'],
          ['10:40', 'Lab result', 'A blood result is ready. The doctor sees it between two patients.'],
          ['13:15', 'Pharmacy', 'The prescription reaches the counter while the patient is still walking there.'],
          ['16:00', 'Discharge', 'Room, lab and medicine charges are together. The family settles one invoice and goes home.'],
        ]}
      />
    </ProductSite>
  );
}
