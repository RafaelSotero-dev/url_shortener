import { z } from 'zod';
import { FastifyTypedInstance } from '../server';
import { CreateNewUrlMongoRepository } from '../repositories/create-url-repository/create-new-url-mongo-repository';
import { CreateNewUrlController } from '../controllers/create-new-url/create-new-url';
import { GetUrlByIdMongoRepository } from '../repositories/get-url-by-id-repository/get-url-by-id-mongo-repository';
import { GetUrlByIdController } from '../controllers/get-url-by-id/get-url-by-id';
import { ErrorHandler } from '../utils/ErrorHandler';

export const route = (app: FastifyTypedInstance) => {
  app.get(
    '/create/:id',
    {
      schema: {
        params: z.object({
          id: z.string().min(6),
        }),
        response: {
          200: z.object({
            data: z.url(),
          }),
          204: z.object({
            data: z.string(),
          }),
          400: z.object({
            data: z.string(),
          }),
        },
      },
    },
    async (req, reply) => {
      try {
        const getUrlByIdRepository = new GetUrlByIdMongoRepository();
        const getUrlByIdController = new GetUrlByIdController(
          getUrlByIdRepository,
        );

        const { body } = await getUrlByIdController.handler({
          params: req.params,
        });

        if (!body) {
          return reply.status(204).send({ data: 'No Content' });
        }

        reply.status(200).send({ data: body });
      } catch (err) {
        const e = err as ErrorHandler;
        const status = e.status as 200 | 400;
        reply.status(status).send({ data: e.message });
      }
    },
  );

  app.post(
    '/create',
    {
      schema: {
        body: z.object({
          url: z.url(),
        }),
        response: {
          201: z.object({
            data: z.string(),
          }),
          204: z.null().describe('No content!'),
        },
      },
    },
    async (req, reply) => {
      try {
        const createNewUrlRepository = new CreateNewUrlMongoRepository();
        const createNewUrlController = new CreateNewUrlController(
          createNewUrlRepository,
        );
        const response = await createNewUrlController.handler({
          body: req.body,
        });

        if (typeof response.body === 'undefined') {
          return reply.status(204);
        }

        reply.status(201).send({ data: response.body });
      } catch (err) {
        console.error(err);
        throw err;
      }
    },
  );
};
