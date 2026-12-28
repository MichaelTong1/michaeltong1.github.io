import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'gatsby';
import styled from 'styled-components';
import { email, phone, industries } from '@config';

export const Page = styled.main`
  && {
    min-height: 0;
    padding-top: 170px;
    padding-bottom: 60px;

    @media (max-width: 768px) {
      padding-top: 130px;
    }
  }

  section {
    max-width: 1080px;
    padding: 60px 0;

    @media (max-width: 768px) {
      padding: 40px 0;
    }
  }

  section:first-of-type {
    padding-top: 0;
  }

  h1 {
    margin-bottom: 24px;
    max-width: 16em;
    font-size: clamp(36px, 5.4vw, 60px);
    line-height: 1.05;
    text-wrap: balance;
  }

  h2 {
    margin-bottom: 30px;
    font-size: clamp(26px, 4vw, var(--fz-heading));
  }

  h3 {
    margin-bottom: 8px;
    font-size: var(--fz-xxl);
    line-height: 1.25;
  }

  p,
  li,
  td {
    color: var(--light-slate);
    line-height: 1.5;
  }

  p {
    max-width: 65ch;
  }

  .lede {
    font-size: var(--fz-xl);
  }

  p > a {
    color: var(--green);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .note {
    margin-top: 20px;
    font-size: var(--fz-md);
  }
`;

export const Split = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 60px;
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(${props => props.cols || 2}, minmax(0, 1fr));
  gap: 40px 50px;

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 30px;
  }
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 36px;

  a {
    ${({ theme }) => theme.mixins.bigButton};
  }

  a.primary {
    color: var(--navy);
    background-color: var(--green);
  }

  a.primary:hover,
  a.primary:focus-visible {
    background-color: var(--white);
  }

  a:focus-visible {
    outline: 2px dashed var(--green);
    outline-offset: 3px;
  }
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;

  th,
  td {
    padding: 14px 16px 14px 0;
    border-bottom: 1px solid var(--lightest-navy);
    text-align: left;
    vertical-align: top;
  }

  th {
    color: var(--lightest-slate);
    font-weight: 600;
  }

  td:last-child,
  thead th:last-child {
    padding-right: 0;
  }

  .price {
    color: var(--green);
    white-space: nowrap;
  }

  @media (max-width: 480px) {
    font-size: var(--fz-md);

    th,
    td {
      padding-right: 10px;
    }
  }
`;

const StyledFigure = styled.figure`
  margin: 0;
  color: var(--lightest-slate);
  font-family: var(--font-sans);
  --ink: var(--lightest-slate);
  --paper: var(--navy);
  --red: var(--green);
  --blue-pale: var(--lightest-navy);
  --grey: var(--slate);
  --grey-pale: var(--light-navy);

  svg {
    display: block;
    width: 100%;
    height: auto;
  }
`;

export const Figure = ({ svg, alt }) => (
  <StyledFigure role="img" aria-label={alt} dangerouslySetInnerHTML={{ __html: svg }} />
);

Figure.propTypes = { svg: PropTypes.string.isRequired, alt: PropTypes.string.isRequired };

const StyledIndustries = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 50px;
  padding: 0;
  margin: 0;
  list-style: none;

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
  }

  a {
    display: block;
    height: 100%;
    padding: 22px 0;
    border-top: 1px solid var(--lightest-navy);
  }

  strong {
    display: block;
    margin-bottom: 4px;
    color: var(--lightest-slate);
    font-size: var(--fz-xxl);
    font-weight: 600;
  }

  a:hover strong,
  a:focus-visible strong {
    color: var(--green);
  }

  span {
    color: var(--light-slate);
  }
`;

export const IndustryList = ({ except }) => (
  <StyledIndustries>
    {industries
      .filter(({ slug }) => slug !== except)
      .map(({ slug, name, line }) => (
        <li key={slug}>
          <Link to={`/industries/${slug}/`}>
            <strong>{name}</strong>
            <span>{line}</span>
          </Link>
        </li>
      ))}
  </StyledIndustries>
);

IndustryList.propTypes = { except: PropTypes.string };

const StyledContact = styled.section`
  .details {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 30px;
    margin-top: 24px;
    font-size: var(--fz-xl);
  }

  .details a {
    padding: 8px 0;
    color: var(--green);
  }
`;

export const BusinessContact = () => (
  <StyledContact id="contact">
    <h2>Start with a free office visit</h2>
    <p>
      Michael spends about an hour looking at your computers, network, email and backups. You get a
      written price within two business days, and there is no obligation to go further.
    </p>
    <div className="details">
      <a href={`mailto:${email}`}>{email}</a>
      <a href={`tel:${phone.replace(/\D/g, '')}`}>{phone}</a>
    </div>
    <Actions>
      <a className="primary" href={`mailto:${email}?subject=Free%20office%20visit`}>
        Book a free office visit
      </a>
    </Actions>
  </StyledContact>
);
