export interface Step {
  transitDetails?: TransitDetails
}

export interface TransitDetails {
  stopDetails: StopDetails
  localizedValues: LocalizedValues
  headsign: string
  headway?: string
  transitLine: TransitLine
  stopCount: number
}

export interface StopDetails {
  arrivalStop: ArrivalStop
  arrivalTime: string
  departureStop: DepartureStop
  departureTime: string
}

export interface ArrivalStop {
  name: string
  location: Location
}

export interface Location {
  latLng: LatLng
}

export interface LatLng {
  latitude: number
  longitude: number
}

export interface DepartureStop {
  name: string
  location: Location2
}

export interface Location2 {
  latLng: LatLng2
}

export interface LatLng2 {
  latitude: number
  longitude: number
}

export interface LocalizedValues {
  arrivalTime: ArrivalTime
  departureTime: DepartureTime
}

export interface ArrivalTime {
  time: Time
  timeZone: string
}

export interface Time {
  text: string
}

export interface DepartureTime {
  time: Time2
  timeZone: string
}

export interface Time2 {
  text: string
}

export interface TransitLine {
  agencies: Agency[]
  name: string
  uri?: string
  color: string
  iconUri?: string
  nameShort: string
  textColor: string
  vehicle: Vehicle
}

export interface Agency {
  name: string
  phoneNumber?: string
  uri: string
}

export interface Vehicle {
  name: Name
  type: string
  iconUri: string
}

export interface Name {
  text: string
}
