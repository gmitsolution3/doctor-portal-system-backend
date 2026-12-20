import { Document } from "mongoose";

export interface TGeolocation {
  lat: number;
  long: number;
}

export interface TLocationInfo {
  title: string;
  detail: string;
  email?: string;
  phone?: string;
}

export interface TLocation {
  geolocation: TGeolocation;
  locationInfo: TLocationInfo;
  isPrimary?: boolean;
}

export interface TSocialProfiles {
  facebook?: string;
  linkedin?: string;
  instagram?: string;
  twitter?: string;
}

export interface TDoctorProfile {
  _id: string;
  name: string;
  specialization: string;
  qualifications: string[];
  designation: string;
  startTime: string;
  endTime: string;
  consultationFee: number;
  sessionDuration: number;
  locations: TLocation[];
  socialProfiles: TSocialProfiles;
  bio?: string;
  experience?: number;
  department?: string;
  hospital?: string;
  contactNumber?: string;
  email?: string;
  photoUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type TDoctorProfileDocument = TDoctorProfile & Document;

export interface TCreateDoctorProfilePayload {
  name: string;
  specialization: string;
  qualifications: string[];
  designation: string;
  startTime: string;
  endTime: string;
  consultationFee: number;
  sessionDuration: number;
  locations?: TLocation[];
  socialProfiles?: TSocialProfiles;
  bio?: string;
  experience?: number;
  department?: string;
  hospital?: string;
  contactNumber?: string;
  email?: string;
  photoUrl?: string;
}

export type TUpdateDoctorProfilePayload = Partial<TCreateDoctorProfilePayload>;
