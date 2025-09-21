import { IGetUrlByIdRepository } from '../../controllers/get-url-by-id/protocols';
import { IHttpRequest } from '../../controllers/protocols';
import { MongoDBConnection } from '../../database/mongoDB';
import { ErrorHandler } from '../../utils/ErrorHandler';

export class GetUrlByIdMongoRepository implements IGetUrlByIdRepository {
  async execute(
    request: IHttpRequest<unknown, Record<'id', string>, unknown>,
  ): Promise<string> {
    try {
      const { params } = request;
      const Url = await new MongoDBConnection().connect();

      if (!params?.id) {
        throw new ErrorHandler('missing parameter', 400);
      }

      const result = await Url.findById({
        _id: params.id,
      });

      return result.url;
    } catch (err) {
      console.error(err);
      throw err;
    }
  }
}
