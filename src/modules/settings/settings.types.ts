import { Document } from "mongoose";

export interface TGoogleSettings {
  accessToken: string;
  refreshToken: string;
  expiryDate: number;
  connected: boolean;
}

export interface TSettings {
  _id: string;
  google: TGoogleSettings;
}

export type TSettingsDocument = TSettings & Document;
