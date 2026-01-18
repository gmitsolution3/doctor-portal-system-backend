export interface IGeolocation {
  lat: number;
  long: number;
}

export interface ILocationInfo {
  title: string;
  detail: string;
  email?: string;
  phone?: string;
}

export interface ILocation {
  geolocation: IGeolocation;
  locationInfo: ILocationInfo;
  isPrimary?: boolean;
}

export interface IDoctorProfile {
  _id: string;
  name: string;
  specialization: string;
  qualifications: string[];
  designation: string;

  // Availability
  startTime: string; // Format: "HH:MM AM/PM"
  endTime: string; // Format: "HH:MM AM/PM"
  consultationFee: number;
  sessionDuration: number; // in minutes: 10, 20, 30
  locations: ILocation[];

  // Social profiles
  socialProfiles: {
    facebook?: string;
    linkedin?: string;
    instagram?: string;
    twitter?: string;
  };

  // Additional information
  bio?: string;
  experience?: number; // in years
  department?: string;
  hospital?: string;
  contactNumber?: string;
  email?: string;
  photoUrl?: string;

  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

export interface IDoctorPayload {
  name: string;
  specialization: string;
  qualifications: string[];
  designation: string;
  startTime: string;
  endTime: string;
  consultationFee: number;
  sessionDuration: number;
  locations?: ILocation[];
  socialProfiles?: {
    facebook?: string;
    linkedin?: string;
    instagram?: string;
    twitter?: string;
  };
  bio?: string;
  experience?: number;
  department?: string;
  hospital?: string;
  contactNumber?: string;
  email?: string;
  photoUrl?: string;
}

export interface IUpdateDoctorPayload {
  name?: string;
  specialization?: string;
  qualifications?: string[];
  designation?: string;
  startTime?: string;
  endTime?: string;
  consultationFee?: number;
  sessionDuration?: number;
  locations?: ILocation[];
  socialProfiles?: {
    facebook?: string;
    linkedin?: string;
    instagram?: string;
    twitter?: string;
  };
  bio?: string;
  experience?: number;
  department?: string;
  hospital?: string;
  contactNumber?: string;
  email?: string;
  photoUrl?: string;
}
