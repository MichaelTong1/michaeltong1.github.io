import React from 'react';
import PropTypes from 'prop-types';
import { BusinessContact, IndustryList, Layout, Page } from '@components';

const IndustriesPage = ({ location }) => (
  <Layout
    location={location}
    title="Industries We Support in the Dallas Metroplex"
    description="Managed IT for Dallas Metroplex surveyors, title and insurance offices, accountants, engineers, architects, builders and law firms.">
    <Page>
      <section>
        <h1>IT that fits how your office works</h1>
        <p className="lede">
          A survey crew, a title office and a tax firm lose time in different ways. Each page covers
          the problems, software and rules that matter in that trade.
        </p>
      </section>
      <section>
        <IndustryList />
        <p className="note">
          In another line of work? If your office has computers, email and files to protect, the
          same plans apply.
        </p>
      </section>
      <BusinessContact />
    </Page>
  </Layout>
);

IndustriesPage.propTypes = { location: PropTypes.object.isRequired };

export default IndustriesPage;
