import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { env } from "./env.js";
import { User } from "../models/userSchema.js";

passport.use(
  new GoogleStrategy(
    {
      clientID: env.CLIENT_ID,
      clientSecret: env.CLIENT_SECRET,
      callbackURL: env.CALLBACK_URL,

    },
    
    async (accessToken, refreshToken, profile, done) => {
      console.log(profile);
      try {
        const user = await User.findOneAndUpdate(
          {
            googleId: profile.id,
          },
          {
            username: profile.displayName,
            email: profile.emails[0].value,
            picture: profile.photos[0].value,
          },
          { upsert: true, new: true },
        );
        done(null, user);
      } catch (error) {
        done(error, null);
      }
    },
  ),
);

console.log(env.CLIENT_ID);
console.log(env.CALLBACK_URL);
