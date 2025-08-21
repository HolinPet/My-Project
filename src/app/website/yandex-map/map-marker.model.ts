export interface Coordinates {
  lat: number;
  lng: number;
  zoom?: number;
}

export interface MapMarker {
  coordinates: Coordinates;
  title?: string;      
  address?: string;      
  phone?: string;        
  email?: string;       
  workTime?: string;     
}