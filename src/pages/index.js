import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'gatsby';
import styled from 'styled-components';
import {
  Actions,
  BusinessContact,
  Figure,
  Grid,
  IndustryList,
  Layout,
  Page,
  Split,
} from '@components';
import office from '@images/office';

const StyledPlans = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 30px;

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
  }

  > div {
    padding: 32px;
    border-radius: var(--border-radius);
    background-color: var(--light-navy);
  }

  .amount {
    margin: 6px 0 16px;
    color: var(--green);
    font-size: 56px;
    font-weight: 600;
    line-height: 1;
  }

  .amount small {
    display: block;
    margin-top: 8px;
    color: var(--light-slate);
    font-size: var(--fz-lg);
    font-weight: 400;
  }
`;

const covered = [
  ['Computers', 'Updates, monitoring and virus and ransomware protection on every PC and Mac.'],
  ['Email', 'Microsoft 365 accounts, two-step sign-in, and spam and phishing filters.'],
  ['Backups', 'Files and email backed up daily. We test a restore every three months.'],
  ['Network', 'Firewall, switches and WiFi set up, updated and watched.'],
  [
    'Help desk',
    'Call or email Monday to Friday, 8 a.m. to 5 p.m. We answer the same business day.',
  ],
  ['Vendors', 'We deal with your internet provider, printer company and software support.'],
];

const IndexPage = ({ location }) => (
  <Layout location={location}>
    <Page>
      <section>
        <Split>
          <div>
            <h1>Your office IT, handled</h1>
            <p className="lede">
              Tong Digital Solutions looks after the computers, email, security and backups of small
              offices in the Dallas Metroplex, for one flat monthly price.
            </p>
            <Actions>
              <a className="primary" href="#contact">
                Book a free office visit
              </a>
              <Link to="/pricing/">See prices</Link>
            </Actions>
          </div>
          <Figure
            svg={office}
            alt="A small office: WiFi, a firewall and switch, a laptop, a desktop with email, and a file PC that backs up to the cloud every day."
          />
        </Split>
      </section>

      <section>
        <h2>What we look after</h2>
        <Grid cols={3}>
          {covered.map(([name, text]) => (
            <div key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          ))}
        </Grid>
        <Actions>
          <Link to="/services/">All services</Link>
        </Actions>
      </section>

      <section>
        <h2>Two plans, no long contract</h2>
        <StyledPlans>
          <div>
            <h3>Managed plan</h3>
            <p className="amount">
              $125 <small>per person per month</small>
            </p>
            <p>
              For offices of 4 or more. Unlimited help desk and one office visit a month, up to 2
              hours.
            </p>
          </div>
          <div>
            <h3>Light plan</h3>
            <p className="amount">
              $50 <small>per computer per month</small>
            </p>
            <p>
              Only for teams of 1 to 3, such as home offices. Help is $125 an hour when you need it.
            </p>
          </div>
        </StyledPlans>
        <p className="note">Prices are plus any sales tax that applies.</p>
        <Actions>
          <Link to="/pricing/">Work out your monthly price</Link>
        </Actions>
      </section>

      <section>
        <h2>Industries we focus on</h2>
        <IndustryList />
      </section>

      <BusinessContact />
    </Page>
  </Layout>
);

IndexPage.propTypes = {
  location: PropTypes.object.isRequired,
};

export default IndexPage;
