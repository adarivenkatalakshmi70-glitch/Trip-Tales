import heroUdaipurImg from '../assets/hero-udaipur.jpg'
import heroMunnarImg from '../assets/hero-munnar-layer.jpg'
import destMeghalayaImg from '../assets/dest-meghalaya.jpg'
import destKashmirImg from '../assets/dest-kashmir.jpg'
import destLadakhImg from '../assets/dest-ladakh.jpg'
import destKeralaImg from '../assets/dest-kerala.jpg'
import destRajasthanImg from '../assets/dest-rajasthan.jpg'
import destHimachalImg from '../assets/dest-himachal.jpg'
import destKyotoImg from '../assets/dest-kyoto.jpg'
import destUttarakhandImg from '../assets/dest-uttarakhand.jpg'
import destSikkimImg from '../assets/dest-sikkim.jpg'
import destSpitiImg from '../assets/dest-spiti.jpg'
import destJaipurImg from '../assets/dest-jaipur.jpg'
import destAndamanImg from '../assets/dest-andaman.jpg'

export const MEDIA = {
  udaipur: heroUdaipurImg,
  munnar: heroMunnarImg,
  meghalaya: destMeghalayaImg,
  kashmir: destKashmirImg,
  ladakh: destLadakhImg,
  kerala: destKeralaImg,
  rajasthan: destRajasthanImg,
  himachal: destHimachalImg,
  kyoto: destKyotoImg,
  uttarakhand: destUttarakhandImg,
  sikkim: destSikkimImg,
  spiti: destSpitiImg,
  jaipur: destJaipurImg,
  andaman: destAndamanImg,
  // Verified Wikimedia Commons direct paths with local fallbacks
  goa: 'https://commons.wikimedia.org/wiki/Special:FilePath/Palolem_Beach%2C_South_Goa.jpg?width=1400',
  dubai: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sunset_Over_Dubai_Marina_by_weeneldo.jpg?width=1400',
  singapore: 'https://commons.wikimedia.org/wiki/Special:FilePath/Marina_Bay_Sands_from_Gardens_By_The_Bay.jpg?width=1400',
  malaysia: 'https://commons.wikimedia.org/wiki/Special:FilePath/Petronas_Towers%2C_Kuala_Lumpur.jpg?width=1400',
  bali: 'https://commons.wikimedia.org/wiki/Special:FilePath/1_Tegalalang_rice_terrace_ubud_bali.jpg?width=1400',
  vietnam: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ha_Long_Bay%2C_Vietnam%2C_Boats.jpg?width=1400',
  thailand: 'https://commons.wikimedia.org/wiki/Special:FilePath/Railay%2C_Krabi%2C_Thailand.jpg?width=1400',
  switzerland: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zermatt_and_Matterhorn.jpg?width=1400',
  paris: 'https://commons.wikimedia.org/wiki/Special:FilePath/Eiffel_Tower_by_the_River_Seine.jpg?width=1400',
  italy: 'https://commons.wikimedia.org/wiki/Special:FilePath/Positano_(Italy)_04.jpg?width=1400',
  greece: 'https://commons.wikimedia.org/wiki/Special:FilePath/Oia-Santorini-Greece.jpg?width=1400',
  spain: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sagrada_Familia_01.jpg?width=1400',
  uk: 'https://commons.wikimedia.org/wiki/Special:FilePath/London%2C_Tower_Bridge.jpg?width=1400',
  germany: 'https://commons.wikimedia.org/wiki/Special:FilePath/Castle_Neuschwanstein.jpg?width=1400',
  austria: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hallstatt_1.jpg?width=1400',
  czech: 'https://commons.wikimedia.org/wiki/Special:FilePath/Charles_Bridge_Prague.jpg?width=1400',
  netherlands: 'https://commons.wikimedia.org/wiki/Special:FilePath/Amsterdam%27s_Canals.jpg?width=1400',
}

export const FALLBACK_BY_REGION = {
  india: heroUdaipurImg,
  beach: destAndamanImg,
  mountains: destHimachalImg,
  international: destKyotoImg,
}
