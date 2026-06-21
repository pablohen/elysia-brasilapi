export interface CepV1 {
  cep: string;
  state: string;
  city: string;
  neighborhood: string;
  street: string;
  service: string;
}

export interface CepV2Location {
  type: string;
  coordinates: {
    longitude: string;
    latitude: string;
  };
}

export interface CepV2 {
  cep: string;
  state: string;
  city: string;
  neighborhood: string;
  street: string;
  timezoneName: string;
  location: CepV2Location;
}
