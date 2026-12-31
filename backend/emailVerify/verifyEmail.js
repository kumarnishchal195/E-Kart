import nodemailer from 'nodemailer'
import 'dotenv/config'

export const verifyEmail = (token,email)=>{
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
        subject: 'Email Verification', 
        text: `Hi! There, You have recently visited
        our website and entered your email.
        Please follow the given link to verify your email
        http://localhost:5173/verify/${token}
        Thanks`  
    };
      transport.sendMail(mailOptions, function(error, response){
      if(error) throw Error(error);
      console.log('Email sent successfully');
      console.log(response);
  }); 
}

  
  
