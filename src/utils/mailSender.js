import nodemailer from "nodemailer";
import Mailgen from "mailgen";
import  User  from "../models/user.model.js";
import { emailVerificationTemplate } from "../utils/mailTemplate.util.js";
import  ApiError  from "../utils/Api-Error.js";

const sendMail = async (options) => {
  try {
    // const mailGenerator = new Mailgen({
    //   theme: "default",
    //   product: {
    //     name: "Safada",
    //     link: "https://Safada.com",
    //   },
    // }) <-- no need of this as i am using fancy mjml
    
    // const emailTextual =mailGenerator.generatePlaintext(options.mailgencontent)  
    // const emailHTML = mailGenerator.generate(options.mailgencontent)  
  
    const tranporter = nodemailer.createTransport({
      port: process.env.MAIL_PORT,
      host: process.env.MAIL_HOST,
      auth: {
        user: process.env.MAIL_USERNAME,
        pass: process.env.MAIL_PASSWORD,
      },
    })
  
    const mail = {
      from: "safada@gmail.com",
      to: options.to,
      subject: options.subject,
      text: options.mailgencontent,
      html: options.mailgencontent,
    }
  

      await tranporter.sendMail(mail)

  } catch (error) {
    console.error("error while sending mail", error);
  }

}

const emailVerificationMail = async (mailUserId,baseUrl) => {
  const user = await User.findById(mailUserId);
  if (!user) {
    throw new ApiError(404, "User not found");
  }
  
  const { unhashedToken, hashedToken, expiryTime } = user.randomTokenGenerator();
  user.emailVerificationToken = hashedToken;
  user.emailVerificationTokenExpiry = expiryTime;
  await user.save({ validateBeforeSave: false })
  
  await sendMail({
    mailgencontent:await emailVerificationTemplate(user?.username,user?.email,`${baseUrl}/api/v1/users/verify-email/${unhashedToken}`),
    to:user?.email,
    subject:"Email Verification",
  })
  
}

export { sendMail, emailVerificationMail };