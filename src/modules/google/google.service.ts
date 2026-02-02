import { google } from "googleapis";
import Settings from "../settings/settings.model";
import { getGoogleOAuthClient } from "./google.client";
import { randomUUID } from 'node:crypto';

export const connectGoogleAccount = async () => {
  const client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI,
  );

  const url = client.generateAuthUrl({
    access_type: "offline",
    scope: ["https://www.googleapis.com/auth/calendar"],
    prompt: "consent",
  });

  return url;
};

export const googleCallback = async (code: string) => {
  const client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI,
  );

  const { tokens } = await client.getToken(code);

  const res = await Settings.findByIdAndUpdate(
    "SYSTEM",
    {
      google: {
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token,
        expiryDate: tokens.expiry_date,
        connected: true,
      },
    },
    { upsert: true },
  );

  return res;
};

export const createGoogleMeet = async (
  startTime: string,
  endTime: string,
) => {
  const auth = await getGoogleOAuthClient();
  const calendar = google.calendar({ version: "v3", auth });

  const response = await calendar.events.insert({
    calendarId: "primary",
    conferenceDataVersion: 1,
    requestBody: {
      summary: "Online Consultation",
      start: {
        dateTime: startTime,
        timeZone: "Asia/Dhaka",
      },
      end: {
        dateTime: endTime,
        timeZone: "Asia/Dhaka",
      },
      conferenceData: {
        createRequest: {
          requestId: randomUUID(),
        },
      },
    },
  });

  return {
    meetLink: response.data.hangoutLink,
    eventId: response.data.id,
  };
};

export const checkGoogleAccountStatus = async () => {
  const settings = await Settings.findById("SYSTEM");

  return settings;
};
