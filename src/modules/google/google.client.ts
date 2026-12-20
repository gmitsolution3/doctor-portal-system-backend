import { google } from "googleapis";
import Settings from "../settings/settings.model";

export const getGoogleOAuthClient = async () => {
  const settings = await Settings.findById("SYSTEM");

  if (!settings?.google?.connected) {
    throw new Error("Google is not connected");
  }

  const client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI,
  );

  client.setCredentials({
    access_token: settings.google.accessToken,
    refresh_token: settings.google.refreshToken,
    expiry_date: settings.google.expiryDate,
  });

  return client;
};
