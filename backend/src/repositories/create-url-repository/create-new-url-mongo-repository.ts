import ShortUniqueId from 'short-unique-id';
import { ICreateURLRepository } from '../../controllers/create-new-url/protocols';
import { IHttpRequest } from '../../controllers/protocols';
import { MongoDBConnection } from '../../database/mongoDB';

export class CreateNewUrlMongoRepository implements ICreateURLRepository {
  async execute(
    request: IHttpRequest<Record<'url', string>, unknown, unknown>,
  ): Promise<Record<'__id', string> | unknown> {
    try {
      const shortID = new ShortUniqueId();
      const Url = await new MongoDBConnection().connect();

      const urlExist = await Url.findOne<{ _id: string }>(
        {
          url: request.body?.url,
        },
        { url: 0, created_at: 0, __v: 0, _id: 1 },
      );

      if (urlExist) {
        return urlExist;
      }

      const newURL = await Url.insertOne({
        _id: shortID.rnd(),
        url: request.body?.url,
      });

      return { _id: newURL._id };
    } catch (err) {
      console.error(err);
      throw err;
    }
  }
}
