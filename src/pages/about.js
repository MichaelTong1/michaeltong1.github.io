import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { About, Actions, BusinessContact, Featured, Jobs, Layout, Page } from '@components';

// The portfolio sections number themselves; here they sit among unnumbered ones
const StyledAbout = styled(Page)`
  .numbered-heading:before {
    display: none;
  }
`;

const AboutPage = ({ location }) => (
  <Layout
    location={location}
    title="About Michael Tong"
    description="Michael Tong owns Tong Digital Solutions and looks after IT for small offices in the Dallas Metroplex. Background, experience and resume.">
    <StyledAbout>
      <section>
        <h1>You deal with Michael directly</h1>
        <p className="lede">
          Michael Tong owns Tong Digital Solutions. The person who visits your office is the person
          who sets up your systems and answers when you call.
        </p>
        <Actions>
          <a href="/resume.pdf">Resume</a>
          <a href="https://www.linkedin.com/in/michaeltong1/">LinkedIn</a>
        </Actions>
      </section>
      <About />
      <Jobs />
      <Featured />
      <BusinessContact />
    </StyledAbout>
  </Layout>
);

AboutPage.propTypes = { location: PropTypes.object.isRequired };

export default AboutPage;
