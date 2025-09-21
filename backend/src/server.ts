import {
  fastify,
  FastifyBaseLogger,
  FastifyInstance,
  RawReplyDefaultExpression,
  RawRequestDefaultExpression,
  RawServerDefault,
} from 'fastify';
import {
  hasZodFastifySchemaValidationErrors,
  serializerCompiler,
  validatorCompiler,
  ZodTypeProvider,
} from 'fastify-type-provider-zod';
import { fastifyCors } from '@fastify/cors';
import { route } from './routes';
import { error } from 'console';

export type FastifyTypedInstance = FastifyInstance<
  RawServerDefault,
  RawRequestDefaultExpression,
  RawReplyDefaultExpression,
  FastifyBaseLogger,
  ZodTypeProvider
>;

const PORT = process.env.PORT ?? 3000;

const app = fastify().withTypeProvider<ZodTypeProvider>();
app.register(fastifyCors, {
  origin: '*',
});
app.setSerializerCompiler(serializerCompiler);
app.setValidatorCompiler(validatorCompiler);

app.setErrorHandler((error, req, reply) => {
  if (hasZodFastifySchemaValidationErrors(error)) {
    const errorArr = error.validation.map((error) => {
      const response = `ERROR:. Code: 400; message: ${error.message}`;
      return response;
    });
    const status = error.statusCode ?? 500;
    reply.status(status).send({ data: { msg: errorArr } });
  }
});

app.register(route);

app.listen({ port: Number(PORT) }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }

  console.log(`Server on ${address}`);
});
