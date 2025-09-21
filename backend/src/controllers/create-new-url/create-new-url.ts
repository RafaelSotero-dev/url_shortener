import { IHttpRequest, IHttpResponse } from '../protocols';
import { ICreateURLController, ICreateURLRepository } from './protocols';

export class CreateNewUrlController implements ICreateURLController {
  constructor(private model: ICreateURLRepository) {}
  async handler(
    body: IHttpRequest<Record<'url', string>, unknown, unknown>,
  ): Promise<IHttpResponse<string>> {
    const response = await this.model.execute(body);
    const { _id } = response as { _id: string };

    if (!_id) {
      return {
        body: undefined,
        status: 400,
      };
    }

    return {
      status: 201,
      body: _id,
    };
  }
}
