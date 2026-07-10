import {Router} from "express"
import * as authController from "../controller/auth.controller.js"
import * as authPassword from "../controller/password.controller.js"
import {authMiddleware} from "../middleware/varify.middleware.js"
import { validate } from "../middleware/error-validate.js"
import {userLogin} from "../validator/zod.vaildator.js"
import { singUp } from "../validator/zod.vaildator.js"
import passport from "passport"

const router = Router()


router.route("/register").post(validate(singUp), authController.userRegister);
router.route("/login").post(validate(userLogin), authController.userLogin);

router.route("/refresh").post(authController.refresh)
router.route("/user").get(authMiddleware, authController.Users);

router.route("/logout").post(authController.userLogout)

router.route("/sendotp").post(authPassword.sendOtp)
router.route("/verify").post(authPassword.verifyOtp)
router.route("/changepassword").post(authPassword.changePassword)

router.get("/google", (req, res, next) => {
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })(req, res, next);
});

router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: "/login",
  }),
  authController.googleCallback,
);

 
export const authRouter  = router


