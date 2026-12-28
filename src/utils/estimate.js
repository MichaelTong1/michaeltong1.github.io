// Prices shown on /pricing/. Change them here and in the tables on that page.
export const rates = {
  person: 125,
  emailOnly: 30,
  shared: 40,
  server: 75,
  minimum: 500,
  lightComputer: 50,
  lightSetup: 100,
};

const count = value => Math.max(0, Math.floor(Number(value) || 0));

export const estimateManaged = ({ people, emailOnly, shared, servers }) => {
  const sum =
    count(people) * rates.person +
    count(emailOnly) * rates.emailOnly +
    count(shared) * rates.shared +
    count(servers) * rates.server;
  const monthly = Math.max(sum, rates.minimum);
  return { monthly, setup: monthly, atMinimum: sum < rates.minimum };
};

export const estimateLight = ({ computers }) => ({
  monthly: count(computers) * rates.lightComputer,
  setup: count(computers) * rates.lightSetup,
});
