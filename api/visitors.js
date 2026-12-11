import { handleVisitorRequest } from '../server/visitorCounter.js';

export default async function handler(req, res) {
    return handleVisitorRequest(req, res);
}
