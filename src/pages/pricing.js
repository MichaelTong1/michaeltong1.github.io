import React, { useState } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { BusinessContact, Grid, Layout, Page, Table } from '@components';
import { estimateLight, estimateManaged } from '@utils/estimate';

const StyledEstimate = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  gap: 40px;
  padding: 36px;
  border-radius: var(--border-radius);
  background-color: var(--light-navy);

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    padding: 24px;
  }

  fieldset {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 0 0 20px;
    padding: 0;
    border: 0;
  }

  legend {
    margin-bottom: 8px;
    color: var(--lightest-slate);
  }

  .plan {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 44px;
    padding: 0 16px;
    border: 1px solid var(--lightest-navy);
    border-radius: var(--border-radius);
    color: var(--lightest-slate);
    cursor: pointer;
  }

  .plan input {
    accent-color: var(--green);
  }

  .count {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 8px 0;
    color: var(--light-slate);
  }

  .count input {
    flex: none;
    width: 84px;
    height: 44px;
    padding: 0 12px;
    border: 1px solid var(--slate);
    border-radius: var(--border-radius);
    background-color: var(--navy);
    color: var(--lightest-slate);
    font: inherit;
  }

  input:focus-visible {
    outline: 2px dashed var(--green);
    outline-offset: 2px;
  }

  output {
    display: block;
    align-self: center;
  }

  .total {
    margin: 0 0 6px;
    color: var(--green);
    font-size: clamp(48px, 7vw, 72px);
    font-weight: 600;
    line-height: 1;
  }
`;

const fields = {
  managed: [
    ['people', 'People who use a computer'],
    ['emailOnly', 'People with email only'],
    ['shared', 'Shared computers'],
    ['servers', 'Servers or backup drives'],
  ],
  light: [['computers', 'Computers']],
};

const usd = n => `$${n.toLocaleString('en-US')}`;

const Estimate = () => {
  const [plan, setPlan] = useState('managed');
  const [counts, setCounts] = useState({
    people: 5,
    emailOnly: 0,
    shared: 0,
    servers: 1,
    computers: 2,
  });
  const managed = plan === 'managed';
  const result = managed ? estimateManaged(counts) : estimateLight(counts);

  return (
    <StyledEstimate>
      <div>
        <fieldset>
          <legend>Plan</legend>
          {[
            ['managed', 'Managed, 4 or more people'],
            ['light', 'Light, 1 to 3 people'],
          ].map(([value, label]) => (
            <label className="plan" key={value} htmlFor={`plan-${value}`}>
              <input
                type="radio"
                name="plan"
                id={`plan-${value}`}
                value={value}
                checked={plan === value}
                onChange={() => setPlan(value)}
              />
              {label}
            </label>
          ))}
        </fieldset>
        {fields[plan].map(([key, label]) => (
          <label className="count" key={key} htmlFor={`count-${key}`}>
            {label}
            <input
              type="number"
              inputMode="numeric"
              min="0"
              max="200"
              id={`count-${key}`}
              value={counts[key]}
              onChange={e => setCounts({ ...counts, [key]: e.target.value })}
            />
          </label>
        ))}
      </div>
      <output aria-live="polite">
        <p className="total">{usd(result.monthly)}</p>
        <p>per month, plus {usd(result.setup)} once for setup.</p>
        {result.atMinimum && <p>This is the $500 monthly minimum for the Managed plan.</p>}
        {!managed && <p>Help is $125 an hour when you need it.</p>}
      </output>
    </StyledEstimate>
  );
};

const plans = [
  ['Best for', 'Offices of 4 or more people', 'Home offices and teams of 1 to 3'],
  ['Price', '$125 per person per month', '$50 per computer per month'],
  ['Help desk', 'Included, unlimited', '$125 per hour'],
  ['Updates and virus protection', 'Included', 'Included'],
  ['Backups checked every day', 'Included', 'Included'],
  ['Email accounts set up and managed', 'Included', '$125 per hour'],
  ['Visit to your office, within 30 miles', 'One per month included', '$125 per hour'],
  ['One-time setup fee', 'Same as one month of service', '$100 per computer'],
  ['Monthly minimum', '$500', 'None'],
];

const managedPrices = [
  ['Person who uses a computer, all their computers included', '$125'],
  ['Person who only has email, such as field staff', '$30'],
  ['Shared computer, such as a front desk or plotter PC', '$40'],
  ['Server or backup drive', '$75'],
];

const extras = [
  ['Big jobs, such as a new server or an office move', 'Fixed price, quoted first'],
  ['Extra office visits, or beyond 30 miles', '$125 per hour'],
  ['Nights, weekends and holidays', '$185 per hour'],
  ['New equipment and software licenses', 'Quoted before you buy'],
  ['Cabling, phones and cameras', 'Quoted first'],
];

const websites = [
  ['One-page website', '$750 once'],
  ['Small business website, up to 5 pages', '$2,000 once'],
  ['Larger sites, stores and booking systems', 'Quoted first'],
  ['Website care plan', '$75 per month'],
];

const PriceTable = ({ rows, head }) => (
  <Table>
    <thead>
      <tr>
        <th scope="col">{head}</th>
        <th scope="col">Price</th>
      </tr>
    </thead>
    <tbody>
      {rows.map(([name, price]) => (
        <tr key={name}>
          <td>{name}</td>
          <td className={price.startsWith('$') ? 'price' : undefined}>{price}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);

PriceTable.propTypes = {
  rows: PropTypes.array.isRequired,
  head: PropTypes.string.isRequired,
};

const PricingPage = ({ location }) => (
  <Layout
    location={location}
    title="Managed IT Pricing"
    description="Managed IT for Dallas-Fort Worth offices at $125 per person per month, or $50 per computer for teams of 1 to 3. See what is included and estimate your price.">
    <Page>
      <section>
        <h1>One flat price a month, worked out in advance</h1>
        <p className="lede">
          Pick the plan that fits your team size and enter your numbers. We confirm the price in
          writing after a free office visit.
        </p>
      </section>
      <section>
        <Estimate />
      </section>
      <section>
        <h2>What each plan includes</h2>
        <Table>
          <thead>
            <tr>
              <th scope="col">
                <span hidden>Feature</span>
              </th>
              <th scope="col">Managed</th>
              <th scope="col">Light</th>
            </tr>
          </thead>
          <tbody>
            {plans.map(([name, managed, light]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{managed}</td>
                <td>{light}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </section>
      <section>
        <Grid>
          <div>
            <h2>Managed plan, per month</h2>
            <PriceTable head="Who or what" rows={managedPrices} />
          </div>
          <div>
            <h2>What costs extra</h2>
            <PriceTable head="Work" rows={extras} />
          </div>
        </Grid>
        <p className="note">
          Hourly work is billed in 15-minute blocks, and you get a price before any of it starts.
        </p>
      </section>
      <section>
        <Grid>
          <div>
            <h2>Backup drive add-on</h2>
            <p>
              A backup drive keeps a second copy of your files in the office. You buy it and own it.
              We tell you which one to get, set it up for a one-time price quoted first, and look
              after it for $75 a month.
            </p>
            <p>
              Keep an online copy as well. A single drive on its own protects you from a broken
              computer, but fire, theft or ransomware can take both copies. The storage company
              bills the online copy by how much you store.
            </p>
          </div>
          <div>
            <h2>Website add-on</h2>
            <PriceTable head="Service" rows={websites} />
            <p className="note">
              The care plan covers hosting, security updates, daily backups and up to 30 minutes of
              changes a month. Your domain name stays in your name.
            </p>
          </div>
        </Grid>
      </section>
      <section>
        <h2>Good to know</h2>
        <Grid>
          <div>
            <h3>No long contract</h3>
            <p>Cancel any time with 30 days’ notice.</p>
          </div>
          <div>
            <h3>Your bill follows your staff count</h3>
            <p>
              It goes up or down only when your team does. Prices are reviewed once a year with 60
              days’ notice.
            </p>
          </div>
          <div>
            <h3>Setup takes two to three weeks</h3>
            <p>We install protection, set up backups and write everything down.</p>
          </div>
          <div>
            <h3>What we need first</h3>
            <p>
              Computers need a current version of Windows, and shared files need to be on a server,
              backup drive or online storage, not one person’s PC. We fix small gaps during setup
              and quote larger ones first.
            </p>
          </div>
        </Grid>
      </section>
      <BusinessContact />
    </Page>
  </Layout>
);

PricingPage.propTypes = { location: PropTypes.object.isRequired };

export default PricingPage;
