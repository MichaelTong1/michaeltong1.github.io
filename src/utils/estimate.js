// Monthly prices for /pricing/, before sales tax. The estimator and the Managed price table both
// read these; the plan comparison and the homepage spell out $125, $50 and $500 themselves.
export const rates = {
  person: 125,
  computersPerPerson: 2,
  extraComputer: 40,
  emailOnly: 30,
  shared: 40,
  windowsServer: 150,
  backupDrive: 75,
  includedTb: 1,
  extraTb: 20,
  minimum: 500,
  lightComputer: 50,
  lightSetup: 100,
  lightMaxPeople: 3,
};

const count = value => Math.max(0, Math.floor(Number(value) || 0));

// Storage is billed by the whole TB, so 1.2 TB counts as 2
const wholeTb = value => Math.max(0, Math.ceil(Number(value) || 0));

export const teamSize = ({ people, emailOnly }) => count(people) + count(emailOnly);

export const lightAllowed = counts => teamSize(counts) <= rates.lightMaxPeople;

export const estimateManaged = ({
  people,
  emailOnly,
  extraComputers,
  shared,
  windowsServers,
  backupDrives,
  storageTb,
}) => {
  const sum =
    count(people) * rates.person +
    count(emailOnly) * rates.emailOnly +
    count(extraComputers) * rates.extraComputer +
    count(shared) * rates.shared +
    count(windowsServers) * rates.windowsServer +
    count(backupDrives) * rates.backupDrive +
    Math.max(0, wholeTb(storageTb) - rates.includedTb) * rates.extraTb;
  const monthly = Math.max(sum, rates.minimum);
  return { monthly, setup: monthly, atMinimum: sum < rates.minimum };
};

export const estimateLight = ({ computers }) => ({
  monthly: count(computers) * rates.lightComputer,
  setup: count(computers) * rates.lightSetup,
});
