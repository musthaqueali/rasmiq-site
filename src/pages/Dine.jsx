import Photo from '../components/Photo';
import { useState } from 'react';
import ProductSite, { Features, Scenario } from '../components/ProductSite';

const STATES = ['Free', 'Seated', 'In the kitchen', 'Served', 'Bill asked'];
const NEXT = ['Seat guests', 'Send order to kitchen', 'Mark as served', 'Ask for bill', 'Take payment'];
const MENU = [['Kerala meals', 180, 'Main kitchen'], ['Beef fry', 220, 'Main kitchen'], ['Porotta', 20, 'Tandoor'], ['Lime soda', 50, 'Bar'], ['Payasam', 80, 'Packing']];
const TABLES = [
  { n: 1, seats: 2, s: 0 }, { n: 2, seats: 2, s: 2 }, { n: 3, seats: 4, s: 3 }, { n: 4, seats: 4, s: 0 },
  { n: 5, seats: 6, s: 2, wide: true }, { n: 6, seats: 4, s: 4 }, { n: 7, seats: 2, s: 1 },
];
const order = (n) => MENU.filter((_, i) => (i + n) % 2 === 0).map(([d, p, k], i) => [d, p, k, ((n + i) % 3) + 1]);

function Floor() {
  const [tables, setTables] = useState(TABLES);
  const [sel, setSel] = useState(6);
  const t = tables.find((x) => x.n === sel);
  const items = t.s >= 2 ? order(t.n) : [];
  const food = items.reduce((a, [, p, , q]) => a + p * q, 0);
  const step = () => setTables((all) => all.map((x) => (x.n === sel ? { ...x, s: (x.s + 1) % 5 } : x)));
  return (
    <div className="floor">
      <div className="floor-plan" role="group" aria-label="Floor plan">
        {tables.map((x) => (
          <button key={x.n} className={`tbl s${x.s} ${x.wide ? 'wide' : ''}`} aria-pressed={x.n === sel} onClick={() => setSel(x.n)}>
            <b>{x.n}</b><span>{STATES[x.s]}</span><small>{x.seats} seats</small>
          </button>
        ))}
      </div>
      <div className="kot" aria-live="polite">
        <header><b>Table {t.n}</b><span>{STATES[t.s]}</span></header>
        {items.length
          ? <ul>{items.map(([d, p, k, q]) => <li key={d}><b>{q}</b><span>{d}<small>{k}</small></span><i>₹{p * q}</i></li>)}</ul>
          : <p>{t.s ? 'Guests are reading the menu.' : 'This table is free.'}</p>}
        {food > 0 && <p className="kot-sum"><span>With 5% GST</span><b>₹{(food * 1.05).toFixed(2)}</b></p>}
        <button className="btn btn-main" onClick={step}>{NEXT[t.s]}</button>
      </div>
      <p className="demo-note">Try it: pick a table and move it along. Sample data.</p>
    </div>
  );
}

export default function Dine() {
  return (
    <ProductSite
      id="dine"
      links={[['#features', 'Features'], ['#in-practice', 'In practice']]}
      action={['#talk', 'Register interest']}
      contactTitle="Be among the first restaurants on Dine."
      contactText="Dine is being finished now. Tell us about your restaurant and we will contact you when it is ready to try."
    >
      <section className="phero">
        <div className="wrap">
          <h1>Keep the floor and the kitchen in step</h1>
          <div className="phero-side"><p className="lead">RASMIQ Dine runs the floor, the kitchen and the cash counter of a restaurant, café, bakery or cloud kitchen. Coming soon.</p></div>
          <Floor />
        </div>
      </section>
      <Photo name="pass" className="photo-band" alt="A cook at the stove with an order screen above the pass" />
      <Features
        title="What Dine covers"
        text="Dine works offline, like POS, and prints on the same thermal printers."
        groups={[
          ['Floor', ['A floor plan you arrange yourself', 'Merge, move and split tables', 'Reservations and a waiting list', 'Guests can order by scanning a QR code at the table']],
          ['Kitchen', ['Each station sees only its own dishes', 'Starters, mains and desserts sent in order', 'Timers that show which ticket is late', 'One tap to mark a dish sold out']],
          ['Bills', ['Split equally, by item or by seat', 'Tips and optional service charge', 'GST for AC and non-AC dining', 'Cash, UPI and card']],
          ['Cost', ['Recipes that take ingredients off stock', 'Food cost and margin for each dish', 'Wastage log', 'Which dishes sell and which only fill the menu']],
          ['Delivery', ['Parcel and token counters', 'Swiggy, Zomato and ONDC orders on one board', 'Commission checked against each payout']],
        ]}
      />
      <Scenario
        title="Friday dinner at a family restaurant"
        intro="Forty covers, three kitchen stations and a queue at the door by eight."
        steps={[
          ['18:45', 'Before the rush', 'The fish curry runs out. The cook marks it sold out and it leaves every menu, including the QR one.'],
          ['19:30', 'Table of eight', 'The waiter joins two tables and takes the order standing there. The bar gets drinks, the tandoor gets breads.'],
          ['20:10', 'A late ticket', 'One main has taken 18 minutes. The ticket turns red before the guest has to ask.'],
          ['21:20', 'Three families, one bill', 'The bill is split by item and each family pays its own way.'],
          ['23:00', 'Closing', 'The owner sees sales, food cost and what was thrown away.'],
        ]}
        related={['fitbowl']}
      />
    </ProductSite>
  );
}
