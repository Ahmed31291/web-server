const Microservice_URL = process.env.REACT_APP_MICROSERVICE_URL || 'http://10.109.34.10:5000/api/microservice';

export const fetchPodsData = async () => {
  const response = await fetch(`${Microservice_URL}/pods`);
  const data = await response.json();
  return data;
};

export const fetchQueryResultsData = async () => {
  const response = await fetch(`${Microservice_URL}/query-results`);
  const data = await response.json();
  return data;
};

export const fetchAllUsers = async () => {
  const response = await fetch(`${Microservice_URL}/all-users-count`);
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  const text = await response.text();
  const data = JSON.parse(text);
  return data[0].all_users_count;
};

export const fetchMAU = async () => {
  const response = await fetch(`${Microservice_URL}/mau`);
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  const data = await response.json();
  const currentMonth = new Date().toISOString().slice(0, 7); // Get current month in 'YYYY-MM' format
  const currentMonthData = data.find(entry => entry.month === currentMonth);
  if (currentMonthData) {
    return currentMonthData.mau;
  } else {
    console.warn('No MAU data for the current month');
    return 0;
  }
};

export const fetchActiveSessions = async () => {
  const response = await fetch(`${Microservice_URL}/active-today`);
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  const data = await response.json();
  return data[0].active_users_today;
};

export const fetchMAUData = async () => {
  try {
    const response = await fetch(`${Microservice_URL}/mau`);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching MAU data:', error);
    return [];
  }
};

export const fetchFailedOnboardingCount = async () => {
  try {
    const response = await fetch(`${Microservice_URL}/failed-onboarding-count`);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    return data[0]?.failed_onboarding_count || 0;
  } catch (error) {
    console.error('Error fetching failed onboarding count:', error);
    return 0;
  }
};