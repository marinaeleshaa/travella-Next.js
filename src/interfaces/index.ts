// interfaces.ts
export interface ICountry {
  id: string;
  name: string;
  img: string;
  description?: string;
  tourist_places?: ITouristPlace[]; // Make this optional
}

export interface ITouristPlace {
  id: string;
  name: string;
  city: string;
  img: string;
  description?: string;
}