import family480 from './family-480.webp';
import family720 from './family-720.webp';
import family960 from './family-960.webp';
import family1149 from './family-1149.webp';
import checkup480 from './dental-checkup-480.webp';
import checkup720 from './dental-checkup-720.webp';
import checkup960 from './dental-checkup-960.webp';
import checkup1122 from './dental-checkup-1122.webp';
import boy480 from './dentist-with-boy-480.webp';
import boy720 from './dentist-with-boy-720.webp';
import boy960 from './dentist-with-boy-960.webp';
import boy1122 from './dentist-with-boy-1122.webp';
import girl480 from './dentist-with-girl-480.webp';
import girl720 from './dentist-with-girl-720.webp';
import girl960 from './dentist-with-girl-960.webp';
import girl1122 from './dentist-with-girl-1122.webp';
import place480 from './kensington-location-480.webp';
import place720 from './kensington-location-720.webp';
import place960 from './kensington-location-960.webp';
import place1200 from './kensington-location-1200.webp';
import logo460 from './clinic-logo-460.webp';
import logo826 from './clinic-logo-826.webp';
import aetna from './insurance/aetna.webp';
import carefirst from './insurance/carefirst.webp';
import cigna from './insurance/cigna.webp';
import deltaDental from './insurance/delta-dental.webp';
import marylandHealthySmiles from './insurance/maryland-healthy-smiles.webp';
import metlife from './insurance/metlife.webp';
import unitedConcordia from './insurance/united-concordia.webp';
import unitedHealthcare from './insurance/unitedhealthcare.webp';

/** A locally stored, pre-compressed image with the width variants a browser may choose from. */
export type ResponsiveImage = { src: string; srcSet: string; width: number; height: number };

function responsive(variants: ReadonlyArray<readonly [url: string, width: number]>, largest: string, width: number, height: number): ResponsiveImage {
  return { src: largest, srcSet: variants.map(([url, w]) => `${url} ${w}w`).join(', '), width, height };
}

export const familyPhoto = responsive([[family480, 480], [family720, 720], [family960, 960], [family1149, 1149]], family1149, 1149, 1369);
export const checkupPhoto = responsive([[checkup480, 480], [checkup720, 720], [checkup960, 960], [checkup1122, 1122]], checkup1122, 1122, 1402);
export const boyVisitPhoto = responsive([[boy480, 480], [boy720, 720], [boy960, 960], [boy1122, 1122]], boy1122, 1122, 1402);
export const girlVisitPhoto = responsive([[girl480, 480], [girl720, 720], [girl960, 960], [girl1122, 1122]], girl1122, 1122, 1402);
export const locationCollage = responsive([[place480, 480], [place720, 720], [place960, 960], [place1200, 1200]], place1200, 1200, 1200);
export const clinicLogo = responsive([[logo460, 460], [logo826, 826]], logo826, 826, 240);

export const insuranceLogoFiles = { aetna, carefirst, cigna, deltaDental, marylandHealthySmiles, metlife, unitedConcordia, unitedHealthcare };
