import nodemailer from 'nodemailer';

const sendAppointmentEmail = async (appointmentDetails) => {
    const { name, email, date, time, service } = appointmentDetails;

    const transporter = nodemailer.createTransport({
        service: 'gmail', // Use your email service
        auth: {
            user: 'your-email@gmail.com', // Your email
            pass: 'your-email-password' // Your email password or app password
        }
    });

    const mailOptions = {
        from: 'your-email@gmail.com',
        to: 'ikrammudasar4@gmail.com', // Recipient email
        subject: 'New Appointment Booking',
        text: `You have a new appointment booking:\n\nName: ${name}\nEmail: ${email}\nDate: ${date}\nTime: ${time}\nService: ${service}`
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log('Email sent successfully');
    } catch (error) {
        console.error('Error sending email:', error);
    }
};

export default sendAppointmentEmail;