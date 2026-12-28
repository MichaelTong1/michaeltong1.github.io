import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Link } from 'gatsby';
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

const StyledTools = styled.dl`
  margin: 0;

  > div {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    gap: 6px 50px;
    padding: 18px 0;
    border-top: 1px solid var(--lightest-navy);

    @media (max-width: 768px) {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  dt {
    color: var(--lightest-slate);
    font-weight: 600;
  }

  dd {
    margin: 0;
    color: var(--light-slate);
  }
`;

const StyledRule = styled.section`
  > div {
    padding: 36px;
    border-radius: var(--border-radius);
    background-color: var(--light-navy);

    @media (max-width: 480px) {
      padding: 24px;
    }
  }
`;

const IndustryTemplate = ({ location, pageContext }) => {
  const { industry, svg } = pageContext;
  const { slug, title, meta, h1, lede, problems, tools, rule, week, faq } = industry;

  return (
    <Layout location={location} title={title} description={meta}>
      <Page>
        <section>
          <Split>
            <div>
              <h1>{h1}</h1>
              <p className="lede">{lede}</p>
              <Actions>
                <a className="primary" href="#contact">
                  Book a free office visit
                </a>
                <Link to="/pricing/">See prices</Link>
              </Actions>
            </div>
            <Figure svg={svg} alt={industry.figure_alt} />
          </Split>
        </section>
        <section>
          <h2>Where offices like yours get stuck</h2>
          <Grid>
            {problems.map(({ h, p }) => (
              <div key={h}>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </Grid>
        </section>
        <section>
          <h2>The tools you run, and what they need</h2>
          <StyledTools>
            {tools.map(({ name, note }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{note}</dd>
              </div>
            ))}
          </StyledTools>
        </section>
        {rule && (
          <StyledRule>
            <div>
              <h2>{rule.h}</h2>
              <p>{rule.p}</p>
              <p className="note">
                Source: <a href={rule.source_url}>{rule.source_name}</a>
              </p>
            </div>
          </StyledRule>
        )}
        <section>
          <h2>Your first month</h2>
          <Grid cols={3}>
            {week.map(({ h, p }) => (
              <div key={h}>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </Grid>
        </section>
        <section>
          <h2>Questions owners ask</h2>
          <Grid cols={3}>
            {faq.map(({ q, a }) => (
              <div key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </Grid>
        </section>
        <BusinessContact />
        <section>
          <h2>Other industries</h2>
          <IndustryList except={slug} />
        </section>
      </Page>
    </Layout>
  );
};

IndustryTemplate.propTypes = {
  location: PropTypes.object.isRequired,
  pageContext: PropTypes.object.isRequired,
};

export default IndustryTemplate;
