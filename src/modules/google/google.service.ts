import { randomUUID } from "node:crypto";
import { google } from "googleapis";
import Settings from "../settings/settings.model";
import { getGoogleOAuthClient } from "./google.client";
import { TGoogleMeetResult } from "./google.types";

const connectGoogleAccount = async () => {
  const client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI,
  );

  return client.generateAuthUrl({
    access_type: "offline",
    scope: ["https://www.googleapis.com/auth/calendar"],
    prompt: "consent",
  });
};

const googleCallback = async (code: string) => {
  const client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI,
  );

  const { tokens } = await client.getToken(code);

  return Settings.findByIdAndUpdate(
    "SYSTEM",
    {
      google: {
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token,
        expiryDate: tokens.expiry_date,
        connected: true,
      },
    },
    { upsert: true, new: true },
  );
};

const createGoogleMeet = async (
  startTime: string,
  endTime: string,
): Promise<TGoogleMeetResult> => {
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

const checkGoogleAccountStatus = async () => {
  return Settings.findById("SYSTEM");
};

export const googleService = {
  connectGoogleAccount,
  googleCallback,
  createGoogleMeet,
  checkGoogleAccountStatus,
};
