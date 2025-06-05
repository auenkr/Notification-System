import Mailgun from 'mailgun.js'
import FormData from 'form-data'
import { MAILGUN_CONFIG } from '../../config';

const mailgun = new Mailgun(FormData)

const client = mailgun.client({
    username: "api",
    key: MAILGUN_CONFIG.API_KEY
})

export default client;