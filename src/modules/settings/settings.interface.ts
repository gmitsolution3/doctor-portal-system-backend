export interface ISettings {
  _id?: string;
  google: {
    accessToken: string;
    refreshToken: string;
    expiryDate: number;
    connected: boolean;
  };
}
