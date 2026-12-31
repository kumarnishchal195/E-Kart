import nodemailer from 'nodemailer'
import 'dotenv/config'

export const sendOTPMail = async(otp,email)=>{
   const transport = nodemailer.createTransport({
   service:'gmail',
   auth: {
             user: process.env.MAIL_USER,
             pass: process.env.MAIL_PASS
        }
   });

    var mailOptions = {
        from: process.env.MAIL_USER, 
        to: email, 
        subject: 'Password Reset OTP', 
        html:`<p>Your OTP for password reset is:<b>${otp}</b></p>`  
    };
      transport.sendMail(mailOptions, function(error, response){
      if(error) throw Error(error);
      console.log('OTP sent successfully');
      console.log(response);
  }); 
}