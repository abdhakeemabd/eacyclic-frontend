/**
 * Legal details shown in the footer and on /terms (Consumer Protection (E-Commerce)
 * Rules, 2020). Fill in the empty values exactly as on your registration documents.
 * Empty values are not shown to shoppers; each filled value appears automatically.
 */
export const BUSINESS_INFO = {
  legalName: '',
  address: 'Edavannappara, Malappuram, Kerala, India', // add street and pincode
  gstin: '',
  grievanceOfficer: '', // full name and designation
  email: 'eacyclic@gmail.com',
  phone: '+91 98460 07257',
};

export const LEGAL_DETAILS = [
  ['Legal Name', BUSINESS_INFO.legalName],
  ['Registered Office', BUSINESS_INFO.address],
  ['GSTIN', BUSINESS_INFO.gstin],
  ['Grievance Officer', BUSINESS_INFO.grievanceOfficer],
].filter(([, value]) => value.trim());
