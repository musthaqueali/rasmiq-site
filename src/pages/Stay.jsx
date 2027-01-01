import Photo from '../components/Photo';
import { useState } from 'react';
import ProductSite, { Features, Scenario } from '../components/ProductSite';

const ROOMS = [['101', 'Garden'], ['102', 'Garden'], ['201', 'Lake view'], ['202', 'Lake view'], ['203', 'Family'], ['301', 'Suite']];
const DAYS = ['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'];
/* [room, first night, nights, guest] */
const START = [[0, 0, 2, 'Nair'], [1, 1, 3, 'Thomas'], [2, 0, 4, 'Fernandes'], [3, 2, 2, 'Rao'], [4, 0, 1, 'Ali'], [4, 3, 3, 'Joseph'], [5, 1, 2, 'Menon']];

function Calendar() {
  const [stays, setStays] = useState(START);
  const [day, setDay] = useState(0);
  const inRoom = (r, d) => stays.find(([a, s, n]) => a === r && d >= s && d < s + n);
  const full = ROOMS.filter((_, r) => inRoom(r, day)).length;
  const arrive = stays.filter(([, s]) => s === day).length;
  const leave = stays.filter(([, s, n]) => s + n === day).length;
  return (
    <div className="cal">
      <div className="cal-grid">
        <span />
        {DAYS.map((d, i) => <button key={d} className="cal-day" aria-pressed={i === day} onClick={() => setDay(i)}>{d}</button>)}
        {ROOMS.map(([n, kind], r) => (
          <div className="cal-row" key={n}>
            <span className="cal-room"><b>{n}</b>{kind}</span>
            {DAYS.map((d, i) => {
              const s = inRoom(r, i);
              if (!s) return <button key={d} className="cal-free" style={{ gridColumn: i + 2 }} aria-label={`Book room ${n} for ${d}`} onClick={() => { setStays([...stays, [r, i, 1, 'New']]); setDay(i); }} />;
              if (s[1] !== i) return null;
              return <span key={d} className={`cal-stay ${s[3] === 'New' ? 'new' : ''}`} style={{ gridColumn: `${i + 2} / span ${s[2]}` }}>{s[3]}</span>;
            })}
          </div>
        ))}
      </div>
      <dl className="cal-sum" aria-live="polite">
        <div><dt>{DAYS[day]} night</dt><dd>{full} of {ROOMS.length}</dd><p>rooms taken</p></div>
        <div><dt>Arriving</dt><dd>{arrive}</dd></div>
        <div><dt>Leaving</dt><dd>{leave}</dd></div>
      </dl>
      <p className="demo-note">Try it: pick a day, or tap an empty night to book it. Sample data.</p>
    </div>
  );
}

export default function Stay() {
  return (
    <ProductSite
      id="stay"
      links={[['#features', 'Features'], ['#in-practice', 'In practice']]}
      action={['#talk', 'Register interest']}
      contactTitle="Tell us about your rooms."
      contactText="Stay is in development. What you tell us now, such as how you take bookings and who cleans the rooms, helps decide what comes first."
    >
      <section className="phero">
        <div className="wrap">
          <h1>Know every room before the guest asks</h1>
          <div className="phero-side"><p className="lead">RASMIQ Stay keeps bookings, housekeeping and guest bills together for hotels, lodges and homestays. Coming soon.</p></div>
          <Calendar />
        </div>
      </section>
      <Photo name="hotel" className="photo-band" alt="A hotel reception desk in warm light" />
      <Features
        title="What we are building"
        text="Stay is at an early stage. This is the plan for the first release."
        groups={[
          ['Bookings', ['One calendar for every room', 'Walk-in, phone and advance bookings', 'Extend, move or shorten a stay']],
          ['Front desk', ['Check-in and check-out', 'Guest details and ID kept with the booking', 'Advance payments and balance due']],
          ['Housekeeping', ['Each room marked to clean, in progress or ready', 'A daily list for the cleaning team', 'Repairs noted against the room']],
          ['Guest bill', ['Room, food and extras on one bill', 'GST worked out on the bill', 'Cash, UPI and card']],
        ]}
      />
      <Scenario
        title="A Sunday at a twelve-room homestay"
        intro="One person at the desk, two on housekeeping and a full house by evening."
        steps={[
          ['08:30', 'Breakfast', 'Two extra breakfasts are added to room 202 from a phone in the dining room.'],
          ['10:45', 'Check-out', 'The bill for 202 already has the breakfasts on it. The guest pays by UPI and leaves.'],
          ['12:20', 'Room ready', 'Housekeeping marks 202 as ready. The desk sees it without walking upstairs.'],
          ['15:00', 'Early arrival', 'A family arrives before time. The desk gives them the room that is ready now.'],
          ['20:30', 'One more night', 'A guest asks to stay until Tuesday. The calendar shows the room is free, so it is done.'],
        ]}
      />
    </ProductSite>
  );
}
