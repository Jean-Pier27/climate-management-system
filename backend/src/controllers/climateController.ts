import { IncomingMessage, ServerResponse } from 'http';
import ClimateRecord from '../models/ClimateRecord';
import climateService from '../services/climateService';

export const getAllRecords = (
  req: IncomingMessage,
  res: ServerResponse
): void => {
  const records = climateService.getAllRecords();

  res.writeHead(200, {
    'Content-Type': 'application/json',
  });

  res.end(JSON.stringify(records));
};

export const getRecordById = (
  req: IncomingMessage,
  res: ServerResponse,
  id: number
): void => {
  const record = climateService.getRecordById(id);

  if (!record) {
    res.writeHead(404, {
      'Content-Type': 'application/json',
    });

    res.end(
      JSON.stringify({
        message: 'Registro no encontrado',
      })
    );

    return;
  }

  res.writeHead(200, {
    'Content-Type': 'application/json',
  });

  res.end(JSON.stringify(record));
};

export const createRecord = (
  req: IncomingMessage,
  res: ServerResponse
): void => {
  let body = '';

  req.on('data', (chunk: Buffer) => {
    body += chunk.toString();
  });

  req.on('end', () => {
    const data: Omit<ClimateRecord, 'id'> = JSON.parse(body);

    if (
      !data.city ||
      data.temperature === undefined ||
      data.humidity === undefined ||
      data.pressure === undefined
    ) {
      res.writeHead(400, {
        'Content-Type': 'application/json',
      });

      res.end(
        JSON.stringify({
          message: 'Datos inválidos',
        })
      );

      return;
    }

    const record = climateService.createRecord(data);

    res.writeHead(201, {
      'Content-Type': 'application/json',
    });

    res.end(JSON.stringify(record));
  });
};

export const updateRecord = (
  req: IncomingMessage,
  res: ServerResponse,
  id: number
): void => {
  let body = '';

  req.on('data', (chunk: Buffer) => {
    body += chunk.toString();
  });

  req.on('end', () => {
    const data: Partial<ClimateRecord> = JSON.parse(body);

    if (
      !data.city ||
      data.temperature === undefined ||
      data.humidity === undefined ||
      data.pressure === undefined
    ) {
      res.writeHead(400, {
        'Content-Type': 'application/json',
      });

      res.end(
        JSON.stringify({
          message: 'Datos inválidos',
        })
      );

      return;
    }

    const updated = climateService.updateRecord(id, data);

    if (!updated) {
      res.writeHead(404, {
        'Content-Type': 'application/json',
      });

      res.end(
        JSON.stringify({
          message: 'Registro no encontrado',
        })
      );

      return;
    }

    res.writeHead(200, {
      'Content-Type': 'application/json',
    });

    res.end(JSON.stringify(updated));
  });
};

export const deleteRecord = (
  req: IncomingMessage,
  res: ServerResponse,
  id: number
): void => {
  const deleted = climateService.deleteRecord(id);

  if (!deleted) {
    res.writeHead(404, {
      'Content-Type': 'application/json',
    });

    res.end(
      JSON.stringify({
        message: 'Registro no encontrado',
      })
    );

    return;
  }

  res.writeHead(200, {
    'Content-Type': 'application/json',
  });

  res.end(
    JSON.stringify({
      message: 'Registro eliminado correctamente',
    })
  );
};
