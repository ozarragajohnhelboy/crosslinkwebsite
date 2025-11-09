import emailjs from '@emailjs/browser'
import { EMAIL_CONFIG } from '../config/emailConfig'

export const sendEmail = async (formData) => {
  try {
    const serviceId = EMAIL_CONFIG.SERVICE_ID || 'YOUR_SERVICE_ID'
    const templateId = EMAIL_CONFIG.TEMPLATE_ID || 'YOUR_TEMPLATE_ID'
    const publicKey = EMAIL_CONFIG.PUBLIC_KEY || 'YOUR_PUBLIC_KEY'

    if (
      serviceId === 'YOUR_SERVICE_ID' ||
      templateId === 'YOUR_TEMPLATE_ID' ||
      publicKey === 'YOUR_PUBLIC_KEY'
    ) {
      return {
        success: false,
        message: 'Email service not configured. Please set up EmailJS credentials.'
      }
    }

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      company: formData.company || 'Not provided',
      message: formData.message,
      to_email: 'hello@crosslink.com',
      reply_to: formData.email
    }

    await emailjs.send(
      serviceId,
      templateId,
      templateParams,
      publicKey
    )

    return {
      success: true,
      message: 'Message sent successfully! We will get back to you soon.'
    }
  } catch (error) {
    return {
      success: false,
      message: error.text || 'Failed to send message. Please try again later.'
    }
  }
}

