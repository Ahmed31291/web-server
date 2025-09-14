const Corebanking_URL = process.env.REACT_APP_Corebanking_URL || 'http://10.109.34.10:5000/api/Corebanking';

export const getClearingStatus = async () => {
  const response = await fetch(`${Corebanking_URL}/clearing`);
  const data = await response.json();
  return data;
};

export const fetchPodsData = async () => {
  const response = await fetch(`${Corebanking_URL}/pods`);
  const data = await response.json();
  return data;
};

export const fetchTransactionsData = async () => {
  const response = await fetch(`${Corebanking_URL}/transactions/successful`);
  const data = await response.json();
  return data;
};

export const fetchServicesStatusData = async () => {
  const response = await fetch(`${Corebanking_URL}/services/status`);
  const data = await response.json();
  return data;
};

export const fetchReversalTransactionsStatus = async () => {
  const response = await fetch(`${Corebanking_URL}/transactions/reversal-status`);
  const data = await response.json();
  return data;
};

export const fetchCobData = async () => {
  const response = await fetch(`${Corebanking_URL}/cob/status`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data = await response.json();
  return data;
}

export const fetchOverviewData = async () => {
  const response = await fetch(`${Corebanking_URL}/overview`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data = await response.json();
  return data;
}

export const fetchPayable = async () => {
  const response = await fetch(`${Corebanking_URL}/payable`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data = await response.json();
  return data;
}
