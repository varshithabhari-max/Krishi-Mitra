import { GovernmentScheme } from '../types';

export const GOVERNMENT_SCHEMES: GovernmentScheme[] = [
  {
    id: 'pm-kisan',
    name: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
    shortName: 'PM-KISAN',
    category: 'Income Support',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    summary:
      'Central Sector Scheme providing direct financial income support to eligible landholding farmer families across India to help cover agricultural input and household needs.',
    eligibility: [
      'Landholding farmer families (husband, wife, and minor children) with cultivable landholding recorded in state/UT land records.',
      'Subject to official exclusion criteria (e.g., institutional landholders, serving/retired government officers, income tax payers, and constitutional post holders are excluded).',
    ],
    benefits: [
      'Financial benefit of ₹6,000 per year per eligible farmer family.',
      'Transferred directly into Aadhaar-seeded bank accounts via Direct Benefit Transfer (DBT) in three equal installments of ₹2,000 every four months.',
    ],
    documentsRequired: [
      'Aadhaar Card (mandatory for e-KYC)',
      'Landholding / Record of Rights (RoR / Khatauni / RTC) papers',
      'Active Bank Account linked with Aadhaar (NPCI DBT enabled)',
      'Active mobile number for OTP and status alerts',
    ],
    applicationProcess: [
      'Visit the official PM-KISAN portal (pmkisan.gov.in) and select "New Farmer Registration", or visit your nearest Common Service Centre (CSC) / local Revenue or Agriculture Officer.',
      'Enter Aadhaar number, state, district, and bank/land details.',
      'Complete mandatory e-KYC online via Aadhaar OTP or biometric authentication at a CSC.',
      'Track beneficiary status and installment history directly on the PM-KISAN portal.',
    ],
    officialUrl: 'https://pmkisan.gov.in/',
    officialPortalLabel: 'pmkisan.gov.in',
  },
  {
    id: 'pmfby',
    name: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    shortName: 'PMFBY',
    category: 'Crop Insurance',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    summary:
      'Comprehensive crop insurance scheme protecting farmers against non-preventable natural risks from pre-sowing to post-harvest stages.',
    eligibility: [
      'All farmers (including sharecroppers and tenant farmers) growing notified crops in notified areas.',
      'Voluntary for both loanee farmers (those with KCC/crop loans) and non-loanee farmers.',
    ],
    benefits: [
      'Capped maximum farmer premium: 2% of sum insured for Kharif crops, 1.5% for Rabi crops, and 5% for annual commercial/horticultural crops.',
      'Remaining actuarial premium is subsidized jointly by Central and State Governments.',
      'Covers yield loss due to drought, flood, hailstorm, pests/diseases, prevented sowing, and localized calamities.',
    ],
    documentsRequired: [
      'Aadhaar Card',
      'Land Ownership Document (RTC / Khatauni) or valid Tenancy/Sharecropping agreement as notified by the State',
      'Bank Passbook copy',
      'Sowing Certificate / self-declaration of sown crop',
    ],
    applicationProcess: [
      'Apply online through the National Crop Insurance Portal (pmfby.gov.in), via the Crop Insurance Mobile App, at your bank branch, or through a CSC before the seasonal cut-off date.',
      'Select state, season, crop, and insured area, and pay the applicable farmer share of the premium.',
      'In case of localized crop loss, report within 72 hours via the Crop Insurance App, toll-free helpline (14447), or local agriculture office.',
    ],
    officialUrl: 'https://pmfby.gov.in/',
    officialPortalLabel: 'pmfby.gov.in',
  },
  {
    id: 'kcc',
    name: 'Kisan Credit Card (KCC) Scheme',
    shortName: 'Kisan Credit Card',
    category: 'Credit & Loans',
    ministry: 'Ministry of Agriculture & Farmers Welfare / RBI / NABARD',
    summary:
      'Provides timely, affordable short-term institutional credit to farmers for cultivation, post-harvest expenses, consumption needs, and allied activities like dairy and fisheries.',
    eligibility: [
      'Individual/joint owner-cultivators, tenant farmers, oral lessees, and sharecroppers.',
      'Self Help Groups (SHGs) or Joint Liability Groups (JLGs) of farmers, as well as animal husbandry and fisheries farmers.',
    ],
    benefits: [
      'Revolving credit limit based on crop scale of finance and land area.',
      'Short-term crop loans up to ₹3 lakh qualify for Interest Subvention and Prompt Repayment Incentive (effective interest rate can be as low as 4% per annum for timely repayment under current Government of India norms).',
      'Collateral-free limit as per prevailing RBI guidelines for small agricultural loans.',
    ],
    documentsRequired: [
      'Completed KCC Application Form',
      'Identity & Address Proof (Aadhaar Card, Voter ID, or PAN)',
      'Landholding documents / lease proof',
      'Passport-size photographs',
    ],
    applicationProcess: [
      'Apply at your nearest Public Sector Bank, Regional Rural Bank (RRB), Cooperative Bank, or via the PM-KISAN / JanSamarth portal.',
      'Submit identity, address, and land/crop cultivation details.',
      'After field and credit verification, the bank issues the KCC RuPay card and sanctioned credit limit.',
    ],
    officialUrl: 'https://www.jansamarth.in/',
    officialPortalLabel: 'jansamarth.in (Official Credit Portal)',
  },
  {
    id: 'soil-health-card',
    name: 'Soil Health Card (SHC) Scheme',
    shortName: 'Soil Health Card',
    category: 'Irrigation & Soil',
    ministry: 'Department of Agriculture & Farmers Welfare',
    summary:
      'Assesses soil nutrient status for every farm holding and issues crop-wise fertilizer and soil amendment recommendations to improve fertility and cut excess chemical costs.',
    eligibility: [
      'All farmers across India with agricultural landholdings.',
    ],
    benefits: [
      'Evaluates 12 key soil parameters: pH, Electrical Conductivity (EC), Organic Carbon (OC), N, P, K, Sulphur, and micronutrients (Zn, Fe, Cu, Mn, B).',
      'Provides customized organic manure and balanced fertilizer dosage recommendations for specific crops.',
    ],
    documentsRequired: [
      'Farmer Name, Mobile Number, and Aadhaar details',
      'Survey / Khasra / Plot number of agricultural land',
    ],
    applicationProcess: [
      'Contact your local Village Agriculture Worker, Krishi Vigyan Kendra (KVK), or State Soil Testing Laboratory for soil sample collection.',
      'Once tested, download or print your Soil Health Card online from soilhealth.dac.gov.in using your registered mobile number or land details.',
    ],
    officialUrl: 'https://soilhealth.dac.gov.in/',
    officialPortalLabel: 'soilhealth.dac.gov.in',
  },
  {
    id: 'pmksy',
    name: 'Pradhan Mantri Krishi Sinchayee Yojana (PMKSY – Per Drop More Crop)',
    shortName: 'PMKSY (Micro-Irrigation)',
    category: 'Irrigation & Soil',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    summary:
      'Promotes water-use efficiency at the farm level through micro-irrigation technologies such as drip and sprinkler irrigation systems.',
    eligibility: [
      'All categories of farmers (with higher subsidy patterns typically available for Small & Marginal farmers as per state norms).',
      'Land must have an assured water source (borewell, open well, canal, or farm pond).',
    ],
    benefits: [
      'Financial subsidy on purchase and installation of drip and sprinkler irrigation systems (exact percentage varies by farmer category and state top-up).',
      'Significantly reduces water usage, weed growth, and labor while improving crop yield uniformity.',
    ],
    documentsRequired: [
      'Aadhaar Card',
      'Land ownership record (RTC / 7-12 / Khatauni)',
      'Bank passbook copy and Passport photo',
      'Quotation/design estimate from an empaneled micro-irrigation vendor',
    ],
    applicationProcess: [
      'Apply through your State Agriculture/Horticulture Department portal (e.g., Raita Samparka Kendra / Kisan Suvidha / State DBT portal) or visit the district horticulture/agriculture office.',
      'Select an approved vendor, complete field inspection, and install the system after work order approval.',
    ],
    officialUrl: 'https://pmksy.gov.in/',
    officialPortalLabel: 'pmksy.gov.in',
  },
  {
    id: 'enam',
    name: 'National Agriculture Market (e-NAM)',
    shortName: 'e-NAM',
    category: 'Market & Organic',
    ministry: 'Ministry of Agriculture & Farmers Welfare (SFAC)',
    summary:
      'Pan-India electronic trading portal networking existing APMC mandis to create a unified national market with transparent price discovery for agricultural commodities.',
    eligibility: [
      'Farmers, Farmer Producer Organizations (FPOs), and licensed traders selling produce in e-NAM integrated mandis.',
    ],
    benefits: [
      'Transparent online auctioning and competitive bidding across mandis.',
      'Direct online payment into farmer bank accounts and access to quality assaying facilities.',
    ],
    documentsRequired: [
      'Aadhaar Card / Government ID',
      'Bank Account details (Account number & IFSC)',
      'Active mobile number',
    ],
    applicationProcess: [
      'Register online at enam.gov.in under "Farmer Registration" or register at the helpdesk of your nearest e-NAM integrated APMC mandi.',
      'Bring your graded produce to the mandi gate, get a lot ID, and participate in electronic bidding.',
    ],
    officialUrl: 'https://www.enam.gov.in/',
    officialPortalLabel: 'enam.gov.in',
  },
  {
    id: 'pkvy',
    name: 'Paramparagat Krishi Vikas Yojana (PKVY)',
    shortName: 'PKVY (Organic)',
    category: 'Market & Organic',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    summary:
      'Supports cluster-based organic farming using Participatory Guarantee System (PGS-India) certification, reducing chemical input dependency and improving soil health.',
    eligibility: [
      'Farmers willing to adopt organic farming practices in clusters (typically 20 hectares or more, subject to state cluster guidelines).',
    ],
    benefits: [
      'Financial assistance per hectare over 3 years for organic inputs, on-farm input production, PGS certification, packing, and marketing support.',
      'Helps farmers build soil organic carbon and access certified organic markets.',
    ],
    documentsRequired: [
      'Aadhaar Card',
      'Land record details',
      'Bank account linked with Aadhaar',
      'Cluster / Group enrollment through State Agriculture Department or Regional Council',
    ],
    applicationProcess: [
      'Contact your District Agriculture Officer, Block Technology Manager (ATMA), or local FPO to join an active PKVY organic cluster.',
      'Register on the PGS-India portal through your Regional Council.',
    ],
    officialUrl: 'https://pgsindia-ncof.gov.in/',
    officialPortalLabel: 'pgsindia-ncof.gov.in',
  },
  {
    id: 'smam',
    name: 'Sub-Mission on Agricultural Mechanization (SMAM)',
    shortName: 'SMAM (Machinery Subsidy)',
    category: 'Credit & Loans',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    summary:
      'Provides subsidies for purchasing modern farm machinery and supports Custom Hiring Centres (CHCs) so small and marginal farmers can access equipment affordably.',
    eligibility: [
      'Individual farmers, FPOs, Self Help Groups, and rural entrepreneurs.',
      'Priority and higher subsidy ceilings generally apply to Small, Marginal, Women, SC, and ST farmers as per official norms.',
    ],
    benefits: [
      'Financial subsidy (typically 40% to 50% depending on farmer category and machine type, up to prescribed ceilings) on tractors, power tillers, seed drills, sprayers, and harvesters.',
      'Access to rental farm equipment via subsidized Custom Hiring Centres.',
    ],
    documentsRequired: [
      'Aadhaar Card',
      'Land Record (RoR / RTC)',
      'Bank Passbook copy & Caste Certificate (if applicable)',
      'RC/Quotation from an approved machinery dealer',
    ],
    applicationProcess: [
      'Register and apply online at agrimachinery.nic.in (or your State DBT Agriculture Machinery portal).',
      'Upload documents, await district approval/sanction letter, and purchase from an approved manufacturer/dealer.',
    ],
    officialUrl: 'https://agrimachinery.nic.in/',
    officialPortalLabel: 'agrimachinery.nic.in',
  },
];
