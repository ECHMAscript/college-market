// Sample colleges. Later the API adds one the first time a student verifies an email from it.
import type { School } from './types';

export const schools: School[] = [
  { id: 'ccri', name: 'Community College of Rhode Island', shortName: 'CCRI', emailDomain: 'ccri.edu', pennant: 0 },
  { id: 'osu', name: 'Ohio State University', shortName: 'OSU', emailDomain: 'osu.edu', pennant: 1 },
  { id: 'uri', name: 'University of Rhode Island', shortName: 'URI', emailDomain: 'uri.edu', pennant: 2 },
  { id: 'ucla', name: 'University of California, Los Angeles', shortName: 'UCLA', emailDomain: 'ucla.edu', pennant: 3 },
  { id: 'bu', name: 'Boston University', shortName: 'BU', emailDomain: 'bu.edu', pennant: 4 },
  { id: 'umass', name: 'University of Massachusetts Amherst', shortName: 'UMASS', emailDomain: 'umass.edu', pennant: 5 },
  { id: 'ric', name: 'Rhode Island College', shortName: 'RIC', emailDomain: 'ric.edu', pennant: 6 },
  { id: 'ut', name: 'University of Texas at Austin', shortName: 'UT', emailDomain: 'utexas.edu', pennant: 7 },
];
