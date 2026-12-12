export interface DataSourceRecord {
  id: string;
  publisher: string;
  dataset: string;
  sourceUrl: string;
  apiUrl: string;
  license: string;
  licenseUrl?: string;
  commercialUse: 'allowed' | 'restricted' | 'unknown';
  redistribution: 'allowed' | 'restricted' | 'unknown';
  approved: boolean;
  updateCadence: string;
  transformation: string;
  validation: string[];
  owner: string;
  failureEscalation: string;
  countryCodes?: string[];
}

export const dataSourceRegistry: DataSourceRecord[] = [
  {
    id: 'us-treasury-fiscal-data',
    publisher: 'U.S. Department of the Treasury, Bureau of the Fiscal Service',
    dataset: 'Average Interest Rates on U.S. Treasury Securities',
    sourceUrl:
      'https://fiscaldata.treasury.gov/datasets/average-interest-rates-treasury-securities/',
    apiUrl:
      'https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/avg_interest_rates',
    license:
      'Treasury Fiscal Data open data; free to copy, adapt, redistribute, and use commercially.',
    commercialUse: 'allowed',
    redistribution: 'allowed',
    approved: true,
    updateCadence: 'Monthly, with the latest record date retained.',
    transformation: 'Filter security_desc=Total Marketable and normalize the percentage amount.',
    validation: ['ISO date', 'unique periods', '0–100 percent range', 'non-null numeric value'],
    owner: 'Data maintainer',
    failureEscalation: 'Keep the last known good snapshot and open an ingestion report failure.',
    countryCodes: ['USA'],
  },
  {
    id: 'world-bank-wdi',
    publisher: 'World Bank',
    dataset:
      'World Development Indicators — India consumer price inflation (IMF International Financial Statistics)',
    sourceUrl: 'https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG?locations=IN',
    apiUrl: 'https://api.worldbank.org/v2/country/IND/indicator/FP.CPI.TOTL.ZG',
    license:
      'Creative Commons Attribution 4.0 International; attribution and change notice required.',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    commercialUse: 'allowed',
    redistribution: 'allowed',
    approved: true,
    updateCadence: 'Annual; latest available year is displayed, not treated as real-time.',
    transformation: 'Keep non-null India observations and normalize the annual percentage value.',
    validation: ['ISO year', 'unique periods', '−100–100 percent range', 'non-null numeric value'],
    owner: 'Data maintainer',
    failureEscalation: 'Keep the last known good snapshot and open an ingestion report failure.',
    countryCodes: ['IND'],
  },
  {
    id: 'fao-food-price-monitoring',
    publisher: 'Food and Agriculture Organization of the United Nations',
    dataset: 'FAO Food Price Index',
    sourceUrl: 'https://www.fao.org/prices/en',
    apiUrl: 'https://www.fao.org/faostat/en/#data/CP',
    license:
      'CC BY 4.0 with additional terms; commercial-promotion and third-party restrictions require review.',
    commercialUse: 'restricted',
    redistribution: 'restricted',
    approved: false,
    updateCadence: 'Monthly.',
    transformation: 'Not integrated pending dataset-level rights review.',
    validation: ['License approval required before ingestion'],
    owner: 'Data maintainer',
    failureEscalation: 'Do not ingest or display values until permissions are documented.',
  },
  {
    id: 'baltic-exchange',
    publisher: 'Baltic Exchange Information Services Ltd',
    dataset: 'Baltic Dry Index',
    sourceUrl: 'https://www.balticexchange.com/en/data-services/methodology/market-data.html',
    apiUrl: 'https://www.balticexchange.com/en/site-services/data-policy.html',
    license: 'Subscription/licence required; public redistribution is not approved.',
    commercialUse: 'restricted',
    redistribution: 'restricted',
    approved: false,
    updateCadence: 'Daily assessment, subject to licence.',
    transformation: 'Not integrated; no public snapshot or derived index is created.',
    validation: ['Written redistribution permission required before ingestion'],
    owner: 'Data maintainer',
    failureEscalation:
      'Keep the indicator unavailable and do not acquire or redistribute the data.',
  },
];

export function getDataSource(sourceId: string): DataSourceRecord {
  const source = dataSourceRegistry.find((candidate) => candidate.id === sourceId);
  if (!source) throw new Error(`Unknown data source: ${sourceId}`);
  return source;
}
