import { IncomingMessage, ServerResponse } from 'http';
import {
  getAllRecords,
  getRecordById,
  createRecord,
  updateRecord,
  deleteRecord,
} from '../controllers/climateController';

const climateRoutes = (req: IncomingMessage, res: ServerResponse): boolean => {
  const urlParts = req.url?.split('/') || [];

  // GET ALL
  if (req.method === 'GET' && req.url === '/api/climate') {
    getAllRecords(req, res);
    return true;
  }

  // GET BY ID
  if (req.method === 'GET' && urlParts.length === 4) {
    getRecordById(req, res, Number(urlParts[3]));
    return true;
  }

  // POST
  if (req.method === 'POST' && req.url === '/api/climate') {
    createRecord(req, res);
    return true;
  }

  // PUT
  if (req.method === 'PUT' && urlParts.length === 4) {
    updateRecord(req, res, Number(urlParts[3]));
    return true;
  }

  // DELETE
  if (req.method === 'DELETE' && urlParts.length === 4) {
    deleteRecord(req, res, Number(urlParts[3]));
    return true;
  }

  return false;
};

export default climateRoutes;
