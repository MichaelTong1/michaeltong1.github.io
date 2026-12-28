import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'gatsby';
import styled from 'styled-components';
import { Actions, BusinessContact, Layout, Page } from '@components';

const StyledServices = styled.dl`
  margin: 0;

  > div {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    gap: 10px 50px;
    padding: 26px 0;
    border-top: 1px solid var(--lightest-navy);

    @media (max-width: 768px) {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  dt {
    color: var(--lightest-slate);
    font-size: 24px;
    font-weight: 600;
    line-height: 1.2;
  }

  dd {
    margin: 0;
  }

  ul {
    padding-left: 1.1em;
    margin: 12px 0 0;
  }

  li::marker {
    color: var(--green);
  }
`;

const services = [
  {
    name: 'Help desk',
    text: 'Call or email when something is not working, Monday to Friday, 8 a.m. to 5 p.m. We answer the same business day.',
    items: [
      'New hires set up, departing staff removed',
      'One office visit a month on the Managed plan, up to 2 hours and within 30 miles',
      'Calls to your internet, printer and software vendors made for you',
    ],
  },
  {
    name: 'Computers',
    text: 'Every Windows PC and Mac is kept up to date and watched for failing hardware and full disks.',
    items: [
      'Windows, macOS and common program updates',
      'Help installing and licensing the software you rely on, such as CAD and accounting programs',
      'A twice-yearly plan of what is getting old and what to budget for',
    ],
  },
  {
    name: 'Email and Microsoft 365',
    text: 'Accounts, licenses and security settings, managed in one place.',
    items: [
      'Two-step sign-in, and spam and phishing filters',
      'SPF, DKIM and DMARC records, so mail forged in your name is easier to reject',
      'Your domain names and DNS looked after',
    ],
  },
  {
    name: 'Security',
    text: 'Protection on every computer, with someone watching for threats and responding to them.',
    items: [
      'Virus and ransomware protection',
      'Dangerous websites blocked',
      'Passwords, licenses and network details kept in one secure place',
    ],
  },
  {
    name: 'Backups',
    text: 'Your files and email are backed up every day, and every three months we test that we can get them back.',
    items: [
      'An online copy that survives fire, theft and ransomware, with 1 TB per office included on the Managed plan',
      'An optional backup drive in your office for a second copy',
    ],
  },
  {
    name: 'Network',
    text: 'We set up and manage UniFi firewalls, switches and WiFi.',
    items: [
      'Guest WiFi kept apart from office computers',
      'Firewall rules, separate networks and equipment updates',
    ],
  },
  {
    name: 'Websites',
    text: 'An add-on for businesses that need a site built or cared for.',
    items: [
      'One-page sites and small business sites up to 5 pages',
      'Hosting, security updates, daily backups and small changes on a monthly care plan',
    ],
  },
];

const ServicesPage = ({ location }) => (
  <Layout
    location={location}
    title="Managed IT Services in the Dallas Metroplex"
    description="Help desk, computers, Microsoft 365, security, backups and UniFi networks for small Dallas Metroplex offices, managed for a flat monthly price.">
    <Page>
      <section>
        <h1>Everything a small office needs from an IT department</h1>
        <p className="lede">
          Most of this is included in the Managed plan’s flat price. Anything that costs extra gets
          a price before the work starts.
        </p>
      </section>
      <section>
        <StyledServices>
          {services.map(({ name, text, items }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>
                <p>{text}</p>
                <ul>
                  {items.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </StyledServices>
        <Actions>
          <Link to="/pricing/">See what each plan includes</Link>
        </Actions>
      </section>
      <section>
        <h2>What we leave to others</h2>
        <p>
          We do not repair hardware, write custom software or certify that you meet a legal or
          insurance rule. Cabling, phones and cameras are quoted separately.
        </p>
      </section>
      <BusinessContact />
    </Page>
  </Layout>
);

ServicesPage.propTypes = { location: PropTypes.object.isRequired };

export default ServicesPage;
