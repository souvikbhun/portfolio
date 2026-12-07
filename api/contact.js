import { handleContactRequest } from '../server/contactMailer.js';

export default async function handler(req, res) {
    return handleContactRequest(req, res);
}
